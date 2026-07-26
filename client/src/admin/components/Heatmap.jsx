import { useState, useEffect } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import { X, Users, AlertTriangle, MapPin } from "lucide-react";

const INDIA_GEO =
  "https://raw.githubusercontent.com/geohacker/india/master/state/india_telengana.geojson";

// GeoJSON NAME_1 value → backend state name
const ALIASES = {
  "Orissa":                    "Odisha",
  "Uttaranchal":               "Uttarakhand",
  "Andaman and Nicobar":       "Andaman and Nicobar Islands",
  "Dadra and Nagar Haveli":    "Dadra and Nagar Haveli and Daman and Diu",
  "Daman and Diu":             "Dadra and Nagar Haveli and Daman and Diu",
};

export default function Heatmap({ stateData: propStateData = [] }) {
  const [tooltip, setTooltip]         = useState(null);
  const [tooltipPos, setTooltipPos]   = useState({ x: 0, y: 0 });
  const [selectedState, setSelected]  = useState(null);
  const [dataMap, setDataMap]         = useState({});

  useEffect(() => {
    const map = {};
    propStateData.forEach((s) => {
      map[s.state.trim()] = {
        state:      s.state,
        totalUsers: s.count,
        gapLevel:   s.count === 0 ? "No Data"  : s.count < 5  ? "Critical" : s.count < 15 ? "Moderate" : "Good",
        gapColor:   s.count === 0 ? "#6b7280"  : s.count < 5  ? "#ef4444"  : s.count < 15 ? "#f59e0b"  : "#10b981",
      };
    });
    setDataMap(map);
  }, [propStateData]);

  const resolve = (geoName) => {
    if (!geoName) return null;
    const canonical = ALIASES[geoName] ?? geoName;
    return dataMap[canonical] ?? null;
  };

  const fillColor = (geoName) => {
    const d = resolve(geoName);
    if (!d)              return "rgba(255,255,255,0.07)";
    if (d.totalUsers === 0) return "rgba(107,114,128,0.45)";
    if (d.totalUsers < 5)   return "rgba(239,68,68,0.75)";
    if (d.totalUsers < 15)  return "rgba(245,158,11,0.7)";
    return "rgba(34,197,94,0.7)";
  };

  return (
    <div className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8 relative">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-black text-white uppercase tracking-tight">
            🗺️ India User Distribution Heatmap
          </h3>
          <p className="text-xs text-white/40 mt-1">Hover over states · Click for details</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {[
            { color: "bg-red-500",     label: "Critical (<5)"   },
            { color: "bg-amber-500",   label: "Moderate (5-15)" },
            { color: "bg-emerald-500", label: "Good (>15)"      },
            { color: "bg-gray-500",    label: "No Data"         },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-full ${color}`} />
              <span className="text-[10px] text-white/50 font-semibold">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-6">
        {/* ── Map ── */}
        <div className="flex-1" style={{ height: 540 }}>
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{
              center: [82.8, 22],   // exact center of India from GeoJSON bbox
              scale:  1050,
            }}
            width={800}
            height={540}
            style={{ width: "100%", height: "100%" }}
          >
            <ZoomableGroup zoom={1}>
              <Geographies geography={INDIA_GEO}>
                {({ geographies }) =>
                  geographies.map((geo) => {
                    const name = geo.properties.NAME_1;
                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill={fillColor(name)}
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth={0.5}
                        style={{
                          default: { outline: "none" },
                          hover: {
                            fill:        "rgba(139,92,246,0.8)",
                            stroke:      "rgba(139,92,246,1)",
                            strokeWidth: 1.5,
                            outline:     "none",
                            cursor:      "pointer",
                          },
                          pressed: { outline: "none" },
                        }}
                        onMouseMove={(evt) => {
                          setTooltip({ name, data: resolve(name) });
                          setTooltipPos({ x: evt.clientX, y: evt.clientY });
                        }}
                        onMouseLeave={() => setTooltip(null)}
                        onClick={() => setSelected({ name, data: resolve(name) })}
                      />
                    );
                  })
                }
              </Geographies>
            </ZoomableGroup>
          </ComposableMap>
        </div>

        {/* ── Detail panel ── */}
        {selectedState?.name && (
          <div className="w-72 shrink-0 bg-white/[0.03] border border-white/[0.08] rounded-3xl p-6 space-y-5 relative">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 p-1.5 rounded-xl bg-white/5 text-white/40 hover:bg-white/10 hover:text-white transition-all"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-violet-500/20 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <h4 className="text-white font-bold">{selectedState.name}</h4>
                <p className="text-xs text-white/40">State Overview</p>
              </div>
            </div>
            {selectedState.data ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/[0.04] rounded-2xl p-4 text-center">
                  <Users className="w-5 h-5 text-violet-400 mx-auto mb-1" />
                  <p className="text-2xl font-black text-white">{selectedState.data.totalUsers}</p>
                  <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Users</p>
                </div>
                <div className="bg-white/[0.04] rounded-2xl p-4 text-center">
                  <AlertTriangle className="w-5 h-5 mx-auto mb-1" style={{ color: selectedState.data.gapColor }} />
                  <p className="text-lg font-black" style={{ color: selectedState.data.gapColor }}>
                    {selectedState.data.gapLevel}
                  </p>
                  <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Status</p>
                </div>
              </div>
            ) : (
              <p className="text-white/30 text-sm text-center py-8">No user data yet.</p>
            )}
          </div>
        )}
      </div>

      {/* ── Tooltip ── */}
      {tooltip?.name && (
        <div
          className="fixed z-50 pointer-events-none bg-[#12121a]/95 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 shadow-2xl min-w-[180px]"
          style={{ left: tooltipPos.x + 14, top: tooltipPos.y - 10 }}
        >
          <p className="text-white font-bold text-sm mb-1">{tooltip.name}</p>
          {tooltip.data ? (
            <div className="space-y-1 text-xs">
              <p className="text-white/60">
                Users: <span className="text-white font-bold">{tooltip.data.totalUsers}</span>
              </p>
              <p className="text-white/60">
                Status:{" "}
                <span className="font-bold" style={{ color: tooltip.data.gapColor }}>
                  {tooltip.data.gapLevel}
                </span>
              </p>
            </div>
          ) : (
            <p className="text-white/40 text-xs">No data</p>
          )}
        </div>
      )}
    </div>
  );
}
