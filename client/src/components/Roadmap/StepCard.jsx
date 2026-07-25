// import { useState, useEffect } from "react";

// export default function StepCard({ step }) {
//   const [done, setDone] = useState(false);

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("progress")) || {};
//     setDone(saved[step.title] || false);
//   }, []);

//   const toggle = () => {
//     const updated = !done;
//     setDone(updated);

//     const saved = JSON.parse(localStorage.getItem("progress")) || {};
//     saved[step.title] = updated;

//     localStorage.setItem("progress", JSON.stringify(saved));
//   };

//   return (
//     <div className="card">
//       <div className="flex justify-between">
//         <h3 className="font-semibold">{step.title}</h3>
//         <input type="checkbox" checked={done} onChange={toggle} />
//       </div>

//       <p className="text-sm mt-2">Skills: {step.skills.join(", ")}</p>

//       <ul className="mt-2 text-sm">
//         {step.tasks.map((t, i) => (
//           <li key={i}>• {t}</li>
//         ))}
//       </ul>

//       <p className="text-green-400 mt-2">{step.outcome}</p>
//     </div>
//   );
// }

import { useState, useEffect } from "react";

const renderTextWithLinks = (text) => {
  if (typeof text !== "string") return text;
  
  // Match Markdown links [Title](url) OR raw URLs (https://... or www....)
  const regex = /(\[[^\]]+\]\([^)]+\)|(?:https?:\/\/|www\.)[^\s<]+[^<.,:;"')\]\s])/g;
  
  const parts = text.split(regex);
  
  // If no links were found at all, turn the text into a smart Google search link
  if (parts.length === 1 && !/^(?:https?:\/\/|www\.)/.test(text) && !/^\[([^\]]+)\]\(([^)]+)\)$/.test(text)) {
    const query = encodeURIComponent(text.trim());
    return (
      <a href={`https://www.google.com/search?q=${query}`} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 hover:underline font-medium flex items-center gap-1 w-fit">
        {text}
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
      </a>
    );
  }

  return parts.map((part, i) => {
    if (!part) return null;
    
    // Check if it's a Markdown link
    const mdMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (mdMatch) {
      const title = mdMatch[1];
      let href = mdMatch[2];
      if (href.startsWith("www.")) href = `https://${href}`;
      return (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 hover:underline break-all font-medium">
          {title}
        </a>
      );
    }
    
    // Check if it's a raw URL
    if (/^(?:https?:\/\/|www\.)/.test(part)) {
      const href = part.startsWith("www.") ? `https://${part}` : part;
      return (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 hover:underline break-all font-medium">
          {part}
        </a>
      );
    }
    
    // Normal text
    return <span key={i}>{part}</span>;
  });
};

export default function StepCard({ step }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("progress")) || {};
    setDone(saved[step.title] || false);
  }, [step.title]);

  const toggle = () => {
    const updated = !done;
    setDone(updated);

    const saved = JSON.parse(localStorage.getItem("progress")) || {};
    saved[step.title] = updated;
    localStorage.setItem("progress", JSON.stringify(saved));
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-white">{step.title}</h3>
        <input 
          type="checkbox" 
          checked={done} 
          onChange={toggle}
          className="w-5 h-5 cursor-pointer"
        />
      </div>

      {step.skills && (
        <div className="mb-3">
          <p className="text-sm font-semibold text-gray-400 mb-1">Skills:</p>
          <p className="text-sm text-white">{step.skills.join(", ")}</p>
        </div>
      )}

      {step.tools && (
        <div className="mb-3">
          <p className="text-sm font-semibold text-gray-400 mb-1">Tools:</p>
          <p className="text-sm text-white">{step.tools.join(", ")}</p>
        </div>
      )}

      {step.tasks && (
        <div className="mb-3">
          <p className="text-sm font-semibold text-gray-400 mb-1">Tasks:</p>
          <ul className="text-sm text-white space-y-1">
            {step.tasks.map((t, i) => (
              <li key={i}>• {t}</li>
            ))}
          </ul>
        </div>
      )}

      {step.outcome && (
        <p className="text-green-400 mt-3 text-sm font-medium">{step.outcome}</p>
      )}

      {step.resources && (
        <div className="mt-4 pt-4 border-t border-gray-700/50">
          <p className="text-sm font-semibold text-gray-400 mb-2">Recommended Resources:</p>
          <div className="space-y-2">
            {typeof step.resources === 'object' && !Array.isArray(step.resources) ? (
              Object.entries(step.resources).map(([type, res], idx) => (
                res && (
                  <div key={idx} className="text-sm">
                    <span className="capitalize font-bold text-gray-300">{type}:</span>{' '}
                    <span className="text-gray-400">
                      {Array.isArray(res) 
                        ? res.map((r, i) => <div key={i} className="pl-4">• {renderTextWithLinks(r)}</div>)
                        : renderTextWithLinks(res)}
                    </span>
                  </div>
                )
              ))
            ) : Array.isArray(step.resources) ? (
              <ul className="text-sm text-gray-400 space-y-1">
                {step.resources.map((res, i) => (
                  <li key={i}>• {renderTextWithLinks(res)}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-400">{renderTextWithLinks(step.resources)}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
