import Opportunity from "../models/opportunity.model.js";
import axios from "axios";

const ADZUNA_APP_ID = process.env.ADZUNA_APP_ID;
const ADZUNA_API_KEY = process.env.ADZUNA_API_KEY;
const CACHE_TTL = (parseInt(process.env.JOBS_CACHE_TTL_SECONDS) || 3600) * 1000;

let adzunaCache = { data: [], fetchedAt: 0 };

async function fetchAdzunaJobs() {
  if (Date.now() - adzunaCache.fetchedAt < CACHE_TTL) return adzunaCache.data;
  try {
    // Fetch multiple categories for diversity
    const queries = ["software", "marketing", "healthcare", "finance", "sales"];
    const requests = queries.map(q =>
      axios.get(`https://api.adzuna.com/v1/api/jobs/in/search/1`, {
        params: { app_id: ADZUNA_APP_ID, app_key: ADZUNA_API_KEY, results_per_page: 4, what: q },
        headers: { "Content-Type": "application/json" }
      }).catch(() => ({ data: { results: [] } }))
    );
    const responses = await Promise.all(requests);
    const seen = new Set();
    const jobs = responses.flatMap(res => res.data.results || [])
      .filter(j => {
        if (seen.has(j.id)) return false;
        seen.add(j.id);
        return true;
      })
      .map(j => ({
        _id: `adzuna_${j.id}`,
        title: j.title,
        description: j.description,
        type: "job",
        location: j.location?.display_name || "India",
        applyLink: j.redirect_url,
        skills: [],
        tags: ["Adzuna"],
        source: "adzuna",
        company: j.company?.display_name || "",
        salary: j.salary_min ? `₹${Math.round(j.salary_min/1000)}k - ₹${Math.round(j.salary_max/1000)}k` : null,
        createdAt: j.created,
      }));
    adzunaCache = { data: jobs, fetchedAt: Date.now() };
    return jobs;
  } catch (err) {
    console.error("Adzuna fetch error:", err.message);
    return adzunaCache.data;
  }
}

// @desc    Create an opportunity (NGO only)
// @route   POST /api/opportunities
export const createOpportunity = async (req, res) => {
  try {
    if (req.user.role !== "ngo") {
      return res.status(403).json({ success: false, message: "Only NGOs can create opportunities" });
    }

    const { title, description, type, skills, tags, location, deadline, contactInfo, applyLink } = req.body;

    if (!title || !description || !type) {
      return res.status(400).json({ success: false, message: "Title, description, and type are required" });
    }

    const opp = await Opportunity.create({
      title,
      description,
      type,
      skills: Array.isArray(skills) ? skills : (skills ? skills.split(",").map(sk => sk.trim()) : []),
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(",").map(t => t.trim()) : []),
      location,
      deadline: deadline || undefined,
      contactInfo,
      applyLink,
      createdBy: req.user.id
    });

    res.status(201).json({ success: true, opportunity: opp });
  } catch (error) {
    console.error("CREATE OPPORTUNITY ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all latest opportunities (public) — DB + Adzuna
// @route   GET /api/opportunities
export const getOpportunities = async (req, res) => {
  try {
    const [dbOpps, adzunaJobs] = await Promise.all([
      Opportunity.find().populate("createdBy", "name email").sort("-createdAt").limit(50).lean(),
      fetchAdzunaJobs()
    ]);
    const opportunities = [...dbOpps, ...adzunaJobs];
    res.status(200).json({ success: true, opportunities });
  } catch (error) {
    console.error("GET OPPORTUNITIES ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get opportunities created by current NGO
// @route   GET /api/opportunities/my
export const getMyOpportunities = async (req, res) => {
  try {
    const opportunities = await Opportunity.find({ createdBy: req.user.id })
      .sort("-createdAt")
      .lean();
    res.status(200).json({ success: true, opportunities });
  } catch (error) {
    console.error("GET MY OPPORTUNITIES ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete opportunity (owner only)
// @route   DELETE /api/opportunities/:id
export const deleteOpportunity = async (req, res) => {
  try {
    const opp = await Opportunity.findById(req.params.id);
    if (!opp) return res.status(404).json({ success: false, message: "Not found" });
    
    if (opp.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    await opp.deleteOne();
    res.status(200).json({ success: true, message: "Opportunity deleted" });
  } catch (error) {
    console.error("DELETE OPPORTUNITY ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
