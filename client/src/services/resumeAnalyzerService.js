import axios from "axios";
import { BASE_API, ANALYZER_API as ANALYZER_BASE } from "../lib/api.js";

export const analyzeResume = async (file, jobDescription = "", jobSkills = []) => {
  const formData = new FormData();
  formData.append("resume", file);
  if (jobDescription) formData.append("jobDescription", jobDescription);
  if (jobSkills.length > 0) formData.append("jobSkills", JSON.stringify(jobSkills));

  const res = await axios.post(`${ANALYZER_BASE}/analyze`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const saveResumeAnalysis = async (payload) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(`${BASE_API}/persistence/resume-analysis`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getMyResumeAnalyses = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${BASE_API}/persistence/resume-analysis`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
