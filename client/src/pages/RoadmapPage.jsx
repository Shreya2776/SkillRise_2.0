// import { useState } from "react";
// import { useRoadmap } from "../hooks/useRoadmap";
// import Roadmap from "../components/Roadmap/RoadmapContainer";

// export default function RoadmapPage() {
//   const { roadmap, generate, update, careerSwitchGenerate, error, loading } = useRoadmap();
//   const [showUpdateForm, setShowUpdateForm] = useState(false);
//   const [pdfFile, setPdfFile] = useState(null);
//   const [targetRole, setTargetRole] = useState("");
//   const [duration, setDuration] = useState("");

//   const handleGenerate = async () => {
//     // Create a simple profile from user input or defaults
//     const profile = {
//       name: "User",
//       targetRole: targetRole || "Software Developer",
//       duration: duration || "6 months",
//       resume: "Looking to advance my career in tech",
//       skills: ["Programming", "Problem Solving"],
//       experience: "Beginner to Intermediate"
//     };

//     try {
//       await generate({ profile });
//     } catch (error) {
//       console.error("Generation failed:", error);
//     }
//   };

//   const handleUpdate = async () => {
//     if (!pdfFile || !targetRole || !duration) {
//       alert("Please provide PDF, target role, and duration");
//       return;
//     }

//     const saved = JSON.parse(localStorage.getItem("progress")) || {};
//     const formData = new FormData();
//     formData.append("resume", pdfFile);
//     formData.append("targetRole", targetRole);
//     formData.append("duration", duration);
//     formData.append("completedSteps", JSON.stringify(Object.keys(saved).filter((k) => saved[k])));

//     try {
//       await update(formData);
//       setShowUpdateForm(false);
//     } catch (error) {
//       console.error("Update failed:", error);
//     }
//   };

//   const handleCareerSwitch = async () => {
//     if (!pdfFile || !targetRole || !duration) {
//       alert("Please provide PDF, target role, and duration");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("resume", pdfFile);
//     formData.append("targetRole", targetRole);
//     formData.append("duration", duration);

//     try {
//       await careerSwitchGenerate(formData);
//       setShowUpdateForm(false);
//     } catch (error) {
//       console.error("Career switch generation failed:", error);
//     }
//   };

//   return (
//     <div className="p-6">
//       <div className="mb-6 space-y-4">
//         {/* Quick Generate Section */}
//         <div className="border border-blue-600 rounded p-4 space-y-4">
//           <h3 className="text-lg font-semibold">Quick Generate Roadmap</h3>
          
//           <div>
//             <label className="block mb-2 text-sm font-medium">Target Role (Optional)</label>
//             <input
//               type="text"
//               value={targetRole}
//               onChange={(e) => setTargetRole(e.target.value)}
//               placeholder="e.g., Frontend Developer (default: Software Developer)"
//               className="block w-full border rounded px-3 py-2"
//               disabled={loading}
//             />
//           </div>

//           <div>
//             <label className="block mb-2 text-sm font-medium">Duration (Optional)</label>
//             <input
//               type="text"
//               value={duration}
//               onChange={(e) => setDuration(e.target.value)}
//               placeholder="e.g., 6 months (default: 6 months)"
//               className="block w-full border rounded px-3 py-2"
//               disabled={loading}
//             />
//           </div>
//           <div className="flex gap-4"></div>
//           <button
//             onClick={handleGenerate}
//             disabled={loading}
//             className="w-full px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "⏳ Generating..." : "Generate Roadmap"}
//           </button>

//         </div>

//         {/* Update Section */}
//         <div className="flex gap-4">
//           <button
//             onClick={() => setShowUpdateForm(!showUpdateForm)}
//             disabled={loading}
//             className="px-4 py-2 bg-purple-600 text-white rounded disabled:opacity-50"
//           >
//             {showUpdateForm ? "Cancel Update" : "Update Roadmap with Resume"}
//           </button>
//         </div>

//         {showUpdateForm && (
//           <div className="border border-gray-600 rounded p-4 space-y-4">
//             <h3 className="text-lg font-semibold">Update Roadmap with Resume</h3>
            
//             <div>
//               <label className="block mb-2 text-sm font-medium">Upload Resume (PDF)</label>
//               <input
//                 type="file"
//                 accept=".pdf"
//                 onChange={(e) => setPdfFile(e.target.files[0])}
//                 className="block w-full text-sm border rounded px-3 py-2"
//                 disabled={loading}
//               />
//             </div>

//             <div>
//               <label className="block mb-2 text-sm font-medium">Target Role</label>
//               <input
//                 type="text"
//                 value={targetRole}
//                 onChange={(e) => setTargetRole(e.target.value)}
//                 placeholder="e.g., Frontend Developer"
//                 className="block w-full border rounded px-3 py-2"
//                 disabled={loading}
//               />
//             </div>

//             <div>
//               <label className="block mb-2 text-sm font-medium">Duration</label>
//               <input
//                 type="text"
//                 value={duration}
//                 onChange={(e) => setDuration(e.target.value)}
//                 placeholder="e.g., 6 months"
//                 className="block w-full border rounded px-3 py-2"
//                 disabled={loading}
//               />
//             </div>

//             <div className="flex gap-4">
//               <button
//                 onClick={handleUpdate}
//                 disabled={loading}
//                 className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
//               >
//                 Submit Update
//               </button>

//               <button
//                 onClick={handleCareerSwitch}
//                 disabled={loading}
//                 className="px-4 py-2 bg-orange-600 text-white rounded disabled:opacity-50"
//               >
//                 Career Switch Mode
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {loading && (
//         <div className="bg-blue-900/30 border border-blue-500 text-blue-200 px-4 py-3 rounded mb-4">
//           <div className="flex items-center gap-3">
//             <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400"></div>
//             <span>Waiting for AI response... This may take a moment.</span>
//           </div>
//         </div>
//       )}

//       {error && (
//         <div className="bg-red-900/30 border border-red-500 text-red-200 px-4 py-3 rounded mb-4">
//           <p className="font-semibold mb-1">❌ Error:</p>
//           <p className="text-sm">{error}</p>
//         </div>
//       )}

//       {roadmap && roadmap.length > 0 && <Roadmap data={roadmap} />}
      
//       {!loading && !error && (!roadmap || roadmap.length === 0) && (
//         <div className="text-gray-400 text-center py-8">
//           Click "Generate Roadmap" to start
//         </div>
//       )}
//     </div>
//   );
// }

import { useState } from "react";
import { useRoadmap } from "../hooks/useRoadmap";
import Roadmap from "../components/Roadmap/RoadmapContainer";

export default function RoadmapPage() {
  const { roadmap, generate, update, careerSwitchGenerate, saveCurrentRoadmap, error, loading, clearRoadmap } = useRoadmap();
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [pdfFile, setPdfFile] = useState(null);
  const [targetRole, setTargetRole] = useState("");
  const [duration, setDuration] = useState("");

  const handleGenerate = async () => {
    // Create a simple profile from user input or defaults
    localStorage.setItem("targetRole", targetRole);
    window.dispatchEvent(new Event("storage"));
    
    const profile = {
      name: "User",
      targetRole: targetRole || "Software Developer",
      duration: duration || "6 months",
      resume: "Looking to advance my career in tech",
      skills: ["Programming", "Problem Solving"],
      experience: "Beginner to Intermediate"
    };

    try {
      await generate({ profile });
    } catch (error) {
      console.error("Generation failed:", error);
    }
  };

  const handleUpdate = async () => {
    if (!pdfFile || !targetRole || !duration) {
      alert("Please provide PDF, target role, and duration");
      return;
    }
    
    localStorage.setItem("targetRole", targetRole);
    window.dispatchEvent(new Event("storage"));

    const saved = JSON.parse(localStorage.getItem("progress")) || {};
    const formData = new FormData();
    formData.append("resume", pdfFile);
    formData.append("targetRole", targetRole);
    formData.append("duration", duration);
    formData.append("completedSteps", JSON.stringify(Object.keys(saved).filter((k) => saved[k])));

    try {
      await update(formData);
      setShowUpdateForm(false);
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const handleCareerSwitch = async () => {
    if (!pdfFile || !targetRole || !duration) {
      alert("Please provide PDF, target role, and duration");
      return;
    }

    const formData = new FormData();
    formData.append("resume", pdfFile);
    formData.append("targetRole", targetRole);
    formData.append("duration", duration);

    try {
      await careerSwitchGenerate(formData);
      setShowUpdateForm(false);
    } catch (error) {
      console.error("Career switch generation failed:", error);
    }
  };

  const [saveStatus, setSaveStatus] = useState("");

  const handleSaveRoadmap = async () => {
    setSaveStatus("saving");
    try {
      await saveCurrentRoadmap();
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus(""), 3000);
    } catch (error) {
      console.error("Save roadmap failed:", error);
      setSaveStatus("error");
      setTimeout(() => setSaveStatus(""), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#06060a] text-gray-200 p-6 md:p-10 font-sans selection:bg-violet-500/30">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Quick Generate Section */}
        <div className="bg-[#12121a] border border-violet-500/20 rounded-2xl p-6 md:p-8 shadow-xl shadow-violet-900/10 space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-indigo-400 opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <h3 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="text-violet-400 bg-violet-400/10 p-2 rounded-lg">⚡</span> 
            Initialize Roadmap
          </h3>
          
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Target Role (Optional)</label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g., Frontend Developer (default: Software Developer)"
              className="block w-full bg-[#0a0a0f] border border-violet-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-gray-600"
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Duration (Optional)</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g., 6 months (default: 6 months)"
              className="block w-full bg-[#0a0a0f] border border-violet-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-gray-600"
              disabled={loading}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex-1 px-6 py-4 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-violet-600/20 tracking-wide"
            >
              {loading ? "⏳ COMPUTING..." : "GENERATE ROADMAP"}
            </button>

            {roadmap && roadmap.length > 0 && (
              <button
                onClick={clearRoadmap}
                disabled={loading}
                className="px-6 py-4 bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 font-bold rounded-xl disabled:opacity-50 transition-all tracking-wide"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Update Section */}
        <div className="flex gap-4">
          <button
            onClick={() => setShowUpdateForm(!showUpdateForm)}
            disabled={loading}
            className="px-6 py-3 bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20 font-bold rounded-xl transition-all tracking-wide text-sm"
          >
            {showUpdateForm ? "CANCEL UPDATE" : "UPDATE WITH RESUME"}
          </button>
        </div>

        {showUpdateForm && (
          <div className="bg-gray-900 border border-purple-500/20 rounded-2xl p-6 md:p-8 shadow-xl shadow-purple-900/10 space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="text-purple-400 bg-purple-400/10 p-2 rounded-lg">📄</span> 
              Update Trajectory
            </h3>
            
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Upload Resume (PDF)</label>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setPdfFile(e.target.files[0])}
                className="block w-full text-sm bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-purple-500/20 file:text-purple-400 hover:file:bg-purple-500/30 transition-all cursor-pointer"
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Target Role</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g., Frontend Developer"
                className="block w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-gray-600"
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Duration</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 6 months"
                className="block w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-gray-600"
                disabled={loading}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="flex-1 px-6 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl disabled:opacity-50 transition-all shadow-lg shadow-green-600/20 tracking-wide"
              >
                ANALYZE & UPDATE
              </button>

              <button
                onClick={handleCareerSwitch}
                disabled={loading}
                className="flex-1 px-6 py-4 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl disabled:opacity-50 transition-all shadow-lg shadow-orange-500/20 tracking-wide"
              >
                CAREER SWITCH MODE
              </button>
            </div>
          </div>
        )}
      </div>

      {loading && (
        <div className="max-w-4xl mx-auto mt-8 bg-violet-500/10 border border-violet-500/30 text-violet-400 px-6 py-4 rounded-2xl flex items-center gap-4 animate-pulse">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-violet-400"></div>
          <span className="font-bold tracking-wide">AETHERIC INTELLIGENCE COMPUTING...</span>
        </div>
      )}

      {error && (
        <div className="max-w-4xl mx-auto mt-8 bg-red-500/10 border border-red-500/30 text-red-400 px-6 py-4 rounded-2xl flex items-start gap-4">
          <span className="text-xl">⚠️</span>
          <div>
            <p className="font-bold mb-1 tracking-wide">COMPUTATION ERROR</p>
            <p className="text-sm opacity-80">{error}</p>
          </div>
        </div>
      )}

      {roadmap && roadmap.length > 0 && (
        <div className="max-w-4xl mx-auto mt-12 space-y-8">
          <div className="flex flex-wrap gap-4 items-center bg-[#12121a] border border-violet-500/20 p-4 rounded-2xl shadow-lg">
            <button
              onClick={handleSaveRoadmap}
              disabled={saveStatus === "saving"}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl disabled:opacity-50 transition-all shadow-lg shadow-emerald-600/20 tracking-wide flex items-center gap-2"
            >
              {saveStatus === "saving" ? "SAVING..." : "SAVE TRAJECTORY"}
            </button>
            {saveStatus === "saved" && <span className="text-emerald-400 font-bold px-4 py-2 bg-emerald-400/10 rounded-xl text-sm">✅ SYNCED</span>}
            {saveStatus === "error" && <span className="text-red-400 font-bold px-4 py-2 bg-red-400/10 rounded-xl text-sm">❌ SYNC FAILED</span>}
          </div>
          
          <div className="bg-gray-900/30 rounded-3xl p-4 md:p-8 border border-gray-800/50 shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-transparent rounded-3xl pointer-events-none"></div>
            <Roadmap data={roadmap} />
          </div>
        </div>
      )}
      
      {!loading && !error && (!roadmap || roadmap.length === 0) && (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <div className="w-24 h-24 bg-[#12121a] border border-violet-500/20 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-violet-900/20 relative">
            <div className="absolute inset-0 rounded-full border border-violet-500/20 animate-ping"></div>
            <span className="text-4xl opacity-50">🗺️</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-300 mb-3 tracking-tight">Awaiting Parameters</h3>
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed">Enter your target role and timeline above to generate a highly optimized career trajectory.</p>
        </div>
      )}
    </div>
  );
}
