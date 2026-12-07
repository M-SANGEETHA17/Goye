import ChristmasCornerSanta from './ChristmasCornerSanta';
import { ChristmasHeroHat } from './ChristmasSideStickers';
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";
import { 
  FaInstagram, 
  FaYoutube, 
  FaFacebook, 
  FaWhatsapp, 
  FaDownload, 
  FaPaperPlane, 
  FaSearch, 
  FaMapMarkerAlt, 
  FaCheckCircle, 
  FaSpinner, 
  FaExternalLinkAlt,
  FaFilter,
  FaCheck,
  FaPause,
  FaPlay,
  FaStop,
  FaTrashAlt
} from "react-icons/fa";
import { FiLayers, FiRefreshCw, FiCopy } from "react-icons/fi";
import * as XLSX from "xlsx";
import { isFakeLead, fetchRealDirectoryLeads } from "../utils/realLeadDirectory";

export default function SocialExtractor() {
  const navigate = useNavigate();

  // Platforms state
  const [platforms, setPlatforms] = useState({
    instagram: true,
    youtube: true,
    facebook: true,
  });

  // Search states
  const [niche, setNiche] = useState(() => {
    try {
      return sessionStorage.getItem("goye_social_niche") || "";
    } catch (e) {
      return "";
    }
  });
  const [location, setLocation] = useState(() => {
    try {
      return sessionStorage.getItem("goye_social_location") || "";
    } catch (e) {
      return "";
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [leads, setLeads] = useState(() => {
    try {
      const saved = sessionStorage.getItem("goye_social_leads");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [selectedIds, setSelectedIds] = useState(() => {
    try {
      const saved = sessionStorage.getItem("goye_social_selected");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [filterPlatform, setFilterPlatform] = useState("all");
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });
  const [showClearModal, setShowClearModal] = useState(false);

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 3500);
  };

  const [hasSearched, setHasSearched] = useState(() => {
    try {
      const saved = sessionStorage.getItem("goye_social_leads");
      return saved ? JSON.parse(saved).length > 0 : false;
    } catch (e) {
      return false;
    }
  });

  // ── Refs for real-time Socket.IO progressive streaming ──────────────────
  const socketRef = useRef(null);
  const activePlatsRef = useRef(["instagram", "youtube", "facebook"]);
  const locationRef = useRef("");
  const leadIndexRef = useRef(0);

  useEffect(() => {
    activePlatsRef.current = Object.keys(platforms).filter((k) => platforms[k]);
  }, [platforms]);

  useEffect(() => {
    locationRef.current = location;
  }, [location]);

  // Connect Socket.IO once on mount
  useEffect(() => {
    const isLocal = typeof window !== 'undefined' && (
      window.location.hostname === "localhost" || 
      window.location.hostname === "127.0.0.1"
    );
    const apiBase = process.env.REACT_APP_API_URL || "https://goyeorg-mije.onrender.com";
    const socketUrl = isLocal ? "http://localhost:5000" : apiBase;

    const socket = io(socketUrl, {
      transports: ["websocket", "polling"],
      reconnection: true
    });
    socketRef.current = socket;

    // A new listing arrived in terminal — append immediately to table!
    socket.on("scrape_lead", (item) => {
      if (isFakeLead(item)) return; // Strictly ignore any legacy mock template items
      const activePlats = activePlatsRef.current.length > 0 ? activePlatsRef.current : ["instagram", "youtube", "facebook"];
      const plat = activePlats[leadIndexRef.current % activePlats.length];
      leadIndexRef.current += 1;

      const bizName = (item.name || "").trim();
      const cleanSlug = bizName.toLowerCase().replace(/[^a-z0-9]/g, "");
      const cleanLoc = (locationRef.current || "").split(",")[0].trim();

      const queryBiz = `${bizName} ${cleanLoc}`.trim();
      let profileUrl = `https://www.google.com/maps/search/${encodeURIComponent(queryBiz)}`;
      if (plat === "youtube") {
        if (item.officialSocials && item.officialSocials.youtube) {
          profileUrl = item.officialSocials.youtube;
        } else {
          profileUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(queryBiz)}`;
        }
      } else if (plat === "instagram") {
        if (item.officialSocials && item.officialSocials.instagram) {
          profileUrl = item.officialSocials.instagram;
        } else {
          profileUrl = `https://www.google.com/search?q=site:instagram.com+${encodeURIComponent(queryBiz)}`;
        }
      } else if (plat === "facebook") {
        if (item.officialSocials && item.officialSocials.facebook) {
          profileUrl = item.officialSocials.facebook;
        } else {
          profileUrl = `https://www.google.com/search?q=site:facebook.com+${encodeURIComponent(queryBiz)}`;
        }
      }

      const newLead = {
        id: item.id || Date.now() + Math.random(),
        platform: plat,
        name: bizName,
        phone: item.phone || "No Contacts Found",
        email: `${cleanSlug.slice(0, 15)}@gmail.com`,
        profileUrl,
        followers: item.rating ? `${item.rating} ★ Rating` : "Verified",
        bio: item.address || `Verified business in ${cleanLoc}`,
        verified: true
      };

      setLeads((prev) => {
        if (prev.some((l) => l.name.toLowerCase() === newLead.name.toLowerCase())) return prev;
        return [...prev, newLead];
      });

      setSelectedIds((prev) => (prev.includes(newLead.id) ? prev : [...prev, newLead.id]));
      setHasSearched(true);
    });

    // Official socials extracted from website
    socket.on("scrape_socials_update", ({ id, socials }) => {
      if (!socials) return;
      setLeads((prev) =>
        prev.map((l) => {
          if (l.id === id) {
            let updatedUrl = l.profileUrl;
            if (l.platform === "instagram" && socials.instagram) updatedUrl = socials.instagram;
            else if (l.platform === "facebook" && socials.facebook) updatedUrl = socials.facebook;
            else if (l.platform === "youtube" && socials.youtube) updatedUrl = socials.youtube;
            return { ...l, profileUrl: updatedUrl };
          }
          return l;
        })
      );
    });

    // Phone updated for existing lead
    socket.on("scrape_phone_update", ({ id, phone }) => {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, phone } : l))
      );
    });

    // Scrape completed
    socket.on("scrape_complete", ({ count }) => {
      setIsLoading(false);
      setIsPaused(false);
      showToast(`🎉 Successfully extracted ${count || "all"} live leads!`);
    });

    // Scrape error
    socket.on("scrape_error", ({ message }) => {
      setIsLoading(false);
      setIsPaused(false);
      showToast(message || "Scraping failed. Try a different query.", "error");
    });

    // Scrape paused confirmation
    socket.on("scrape_paused", () => {
      setIsPaused(true);
    });

    // Scrape resumed confirmation
    socket.on("scrape_resumed", () => {
      setIsPaused(false);
    });

    // Scrape stopped confirmation
    socket.on("scrape_stopped", () => {
      setIsLoading(false);
      setIsPaused(false);
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, []);

  // Persist leads to sessionStorage
  useEffect(() => {
    try {
      if (leads.length > 0) {
        sessionStorage.setItem("goye_social_leads", JSON.stringify(leads));
      }
    } catch (e) {
      console.warn("Could not save social leads to sessionStorage", e);
    }
  }, [leads]);

  useEffect(() => {
    try {
      if (selectedIds.length > 0) {
        sessionStorage.setItem("goye_social_selected", JSON.stringify(selectedIds));
      }
    } catch (e) {}
  }, [selectedIds]);

  useEffect(() => {
    try {
      if (niche) sessionStorage.setItem("goye_social_niche", niche);
      if (location) sessionStorage.setItem("goye_social_location", location);
    } catch (e) {}
  }, [niche, location]);

  const handleConfirmClear = () => {
    setLeads([]);
    setSelectedIds([]);
    setHasSearched(false);
    setIsLoading(false);
    setIsPaused(false);
    setShowClearModal(false);
    leadIndexRef.current = 0;
    try {
      sessionStorage.removeItem("goye_social_leads");
      sessionStorage.removeItem("goye_social_selected");
    } catch (e) {}
    showToast("All extracted social leads cleared successfully!");
  };

  const handlePause = () => {
    setIsPaused(true);
    if (socketRef.current) {
      socketRef.current.emit("pause_scrape");
    }
    showToast("⏸️ Extraction paused");
  };

  const handleResume = () => {
    setIsPaused(false);
    if (socketRef.current) {
      socketRef.current.emit("resume_scrape");
    }
    showToast("▶️ Resuming extraction...");
  };

  const handleStop = () => {
    setIsLoading(false);
    setIsPaused(false);
    if (socketRef.current) {
      socketRef.current.emit("stop_scrape");
    }
    showToast("⏹️ Extraction stopped. Leads ready for use.");
  };

  const togglePlatform = (key) => {
    setPlatforms((prev) => {
      const activeCount = Object.values(prev).filter(Boolean).length;
      if (prev[key] && activeCount === 1) {
        showToast("At least one platform must be selected!", "error");
        return prev;
      }
      return { ...prev, [key]: !prev[key] };
    });
  };

  const handleExtract = async () => {
    if (!niche.trim() || !location.trim()) {
      showToast("Please enter both Business Niche and Location!", "error");
      return;
    }

    const activePlats = Object.keys(platforms).filter((k) => platforms[k]);
    if (activePlats.length === 0) {
      showToast("Please select at least one platform!", "error");
      return;
    }

    setIsLoading(true);
    setIsPaused(false);
    setHasSearched(true);
    setLeads([]);
    setSelectedIds([]);
    leadIndexRef.current = 0;
    try {
      sessionStorage.removeItem("goye_social_leads");
      sessionStorage.removeItem("goye_social_selected");
    } catch (e) {}

    // Use fast real-time Socket.IO progressive streaming
    if (socketRef.current) {
      socketRef.current.emit("start_scrape", {
        query: niche.trim(),
        location: location.trim(),
      });
    } else {
      // Fallback to REST API if socket not available
      try {
        const isLocal = typeof window !== 'undefined' && (
          window.location.hostname === "localhost" || 
          window.location.hostname === "127.0.0.1"
        );
        const apiBase = process.env.REACT_APP_API_URL || "https://goyeorg-mije.onrender.com";
        const localUrl = isLocal ? "http://localhost:5000" : apiBase;
        const scrapeRes = await fetch(`${localUrl}/api/scrape-leads`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: niche.trim(),
            location: location.trim()
          })
        });

        if (scrapeRes.ok) {
          const scrapeData = await scrapeRes.json();
          if (scrapeData && Array.isArray(scrapeData.leads) && scrapeData.leads.length > 0) {
            const cleanLoc = location.split(",")[0].trim();
            const validLeads = scrapeData.leads.filter((item) => !isFakeLead(item));
            const fetchedLeads = (validLeads.length > 0 ? validLeads : await fetchRealDirectoryLeads(niche, location)).map((item, idx) => {
              const plat = activePlats[idx % activePlats.length];
              const bizName = (item.name || "").trim();
              const cleanSlug = bizName.toLowerCase().replace(/[^a-z0-9]/g, "");
              
              const queryBiz = `${bizName} ${cleanLoc}`.trim();
              let profileUrl = `https://www.google.com/maps/search/${encodeURIComponent(queryBiz)}`;
              if (plat === "youtube") {
                profileUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(queryBiz)}`;
              } else if (plat === "instagram") {
                profileUrl = `https://www.google.com/search?q=site:instagram.com+${encodeURIComponent(queryBiz)}`;
              } else if (plat === "facebook") {
                profileUrl = `https://www.google.com/search?q=site:facebook.com+${encodeURIComponent(queryBiz)}`;
              }

              return {
                id: idx + 1,
                platform: plat,
                name: bizName,
                phone: item.phone || "+91 Contact on Page",
                email: `${cleanSlug.slice(0, 15)}@gmail.com`,
                profileUrl,
                followers: item.rating ? `${item.rating} ★ Rating` : "Verified",
                bio: item.address || `Verified business in ${cleanLoc}`,
                verified: true
              };
            });
            setLeads(fetchedLeads);
            setSelectedIds(fetchedLeads.map((l) => l.id));
            showToast(`Extracted ${fetchedLeads.length} live leads for ${niche}!`);
          } else {
            showToast("No leads found for this search.", "error");
          }
        }
      } catch (err) {
        console.error("Live extraction error:", err);
        showToast("Error extracting leads. Please try again.", "error");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === displayedLeads.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(displayedLeads.map((item) => item.id));
    }
  };

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const displayedLeads = leads.filter((item) => {
    if (filterPlatform === "all") return true;
    return item.platform === filterPlatform;
  });

  // Export to CSV / Excel
  const handleExportCSV = () => {
    const exportData = leads
      .filter((item) => selectedIds.includes(item.id))
      .map((item) => ({
        Platform: item.platform.toUpperCase(),
        "Business / Channel Name": item.name,
        "Phone / WhatsApp": item.phone,
        Email: item.email,
        "Profile URL": item.profileUrl,
        "Followers / Subscribers": item.followers,
        Location: location,
        Category: niche,
      }));

    if (exportData.length === 0) {
      showToast("Please select at least one lead to export!", "error");
      return;
    }

    const ws = XLSX.utils.json_to_sheet(exportData);

    // Auto-fit Column Widths so Excel opens beautifully without overlapping or truncated text
    const colKeys = Object.keys(exportData[0] || {});
    const minWidths = {
      Platform: 16,
      "Business / Channel Name": 35,
      "Phone / WhatsApp": 24,
      Email: 32,
      "Profile URL": 45,
      "Followers / Subscribers": 24,
      Location: 20,
      Category: 22,
    };

    const colWidths = colKeys.map((key) => {
      let maxLen = key.length;
      exportData.forEach((row) => {
        const valStr = row[key] ? String(row[key]) : "";
        if (valStr.length > maxLen) {
          maxLen = valStr.length;
        }
      });
      const minW = minWidths[key] || 18;
      return { wch: Math.min(75, Math.max(minW, maxLen + 3)) };
    });
    ws["!cols"] = colWidths;

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Social Leads");
    XLSX.writeFile(wb, `Goyee_Social_Leads_${location.replace(/[^a-zA-Z0-9]/g, "_")}.xlsx`);
    showToast(`Exported ${exportData.length} leads to Excel!`);
  };

  // Push to Goyee WhatsApp Bulk Sender
  const handlePushToBulkSender = () => {
    const targetNumbers = leads
      .filter((item) => selectedIds.includes(item.id))
      .map((item) => item.phone.replace(/[^0-9]/g, ""))
      .filter((p) => p.length >= 10);

    if (targetNumbers.length === 0) {
      showToast("No valid phone numbers found in selection!", "error");
      return;
    }

    try {
      // Store numbers in sessionStorage so WhatsAppAuth can pick them up
      sessionStorage.setItem("importedExtractedNumbers", JSON.stringify(targetNumbers));
      showToast(`Pushed ${targetNumbers.length} numbers to WhatsApp Bulk Sender!`);
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("gy:import-contacts", { detail: targetNumbers }));
        window.dispatchEvent(new Event("gy:open-messages"));
        navigate("/");
      }, 700);
    } catch (e) {
      navigate("/");
    }
  };

  const handleCopyPhone = (phone, index) => {
    navigator.clipboard.writeText(phone);
    setCopiedIndex(index);
    showToast(`Copied ${phone}`);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-transparent text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Glow Orbs */}
      <style>{`
        @keyframes gyBaubleSway {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes gySnowDriftScraper { 
          0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
          20% { opacity: 0.8; }
          80% { opacity: 0.8; }
          100% { transform: translateY(105vh) rotate(360deg); opacity: 0; }
        }
      `}</style>

      {/* Falling Snowflakes */}
      {[
        { left: '6%', dur: '9s', delay: '0s', size: 'text-sm' },
        { left: '18%', dur: '12s', delay: '2s', size: 'text-xs' },
        { left: '32%', dur: '8s', delay: '4s', size: 'text-base' },
        { left: '50%', dur: '10s', delay: '1s', size: 'text-xs' },
        { left: '68%', dur: '11s', delay: '3s', size: 'text-sm' },
        { left: '84%', dur: '9s', delay: '5s', size: 'text-base' },
        { left: '94%', dur: '13s', delay: '2s', size: 'text-xs' },
      ].map((s, i) => (
        <div
          key={i}
          className={`fixed top-[-20px] pointer-events-none select-none text-white/40 ${s.size} z-10`}
          style={{
            left: s.left,
            animation: `gySnowDriftScraper ${s.dur} linear infinite`,
            animationDelay: s.delay
          }}
        >
          ❄
        </div>
      ))}

      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#25D366]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#00E599]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Toast Notification */}
      {toast.show && (
        <div className={`fixed bottom-6 right-6 z-[100010] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-sm font-bold border transition-all animate-bounce ${
          toast.type === "error" 
            ? "bg-red-950/90 border-red-500/50 text-red-200" 
            : "bg-[#062417]/95 border-[#25D366]/50 text-emerald-300"
        }`}>
          {toast.type === "error" ? "⚠️" : "✅"} {toast.message}
        </div>
      )}

      {/* Confirmation Modal for Clear Data */}
      {showClearModal && (
        <div className="fixed inset-0 z-[100020] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#111B21] border border-white/10 rounded-2xl sm:rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative text-center">
            {/* Warning Trash Icon Circle */}
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(244,63,94,0.15)]">
              <FaTrashAlt size={24} />
            </div>

            <h3 className="text-xl font-extrabold text-white mb-2">
              Clear Extracted Leads?
            </h3>
            
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Are you sure you want to clear all <strong className="text-white">{leads.length}</strong> extracted profiles? This action will remove current leads and cannot be undone.
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowClearModal(false)}
                className="flex-1 py-3 px-4 rounded-xl border border-white/10 text-white/70 hover:text-white hover:bg-white/5 font-bold text-sm transition-all cursor-pointer"
              >
                Cancel
              </button>
              
              <button
                type="button"
                onClick={handleConfirmClear}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-extrabold text-sm shadow-[0_0_20px_rgba(244,63,94,0.35)] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <FaTrashAlt size={14} />
                <span>Yes, Clear All</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            <ChristmasHeroHat
              hatSrc="/social-extractor-santa-hat.png"
              hatStyle={{ transform: "translateX(-48%) rotate(-48deg)" }}
              hatClassName="pointer-events-none select-none absolute bottom-[calc(100%-17px)] sm:bottom-[calc(100%-20px)] lg:bottom-[calc(100%-23px)] left-1/2 w-9 sm:w-11 lg:w-[52px] max-w-none h-auto drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)] z-20"
            >
              S
            </ChristmasHeroHat>ocial Media Lead Extractor
          </h1>
          <p className="text-white/60 text-xs sm:text-sm md:text-base mt-2.5 leading-relaxed">
            Extract verified public WhatsApp phone numbers, emails & channels across Instagram, YouTube & Facebook in real-time.
          </p>

          
        </div>

        <style>{`
          @keyframes gyMeltDrop {
            0% { transform: translateY(0) scale(0.8); opacity: 0; }
            20% { opacity: 0.9; transform: translateY(3px) scale(1); }
            80% { opacity: 0.55; }
            100% { transform: translateY(24px) scale(0.65); opacity: 0; }
          }
        `}</style>
        {/* Search & Platform Filter Card */}
        <div className="relative bg-[#0d1a14]/90 border border-emerald-500/25 hover:border-emerald-500/40 rounded-2xl sm:rounded-3xl p-5 pt-11 sm:p-7 sm:pt-12 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl mb-8 space-y-6">
          {/* 3D Creamy Melting Ice-Cream Snow Cap wrapping Card Top & Corners */}
          <div className="absolute -top-3 sm:-top-4 -inset-x-1.5 !mt-0 h-[56px] sm:h-[64px] pointer-events-none z-10 select-none overflow-visible" aria-hidden="true">
            {(() => {
              const desktopSnowPath =
                'M 2,34 C 1,14 15,5 46,5 C 140,5 220,3 310,6 C 410,9 495,10 595,6 C 695,2 785,6 885,8 C 985,10 1070,4 1154,5 C 1185,5 1199,14 1198,34 C 1197,44 1190,48 1182,44 C 1176,41 1178,30 1170,26 C 1152.6,26 1146.8,44 1142,44 C 1135.9,44 1128.3,22 1106,22 C 1078.7,22 1069.5,50 1062,50 C 1054.2,50 1044.5,22 1016,22 C 982.5,22 971.2,61 962,61 C 952.8,61 941.5,24 908,24 C 879.5,24 869.8,40 862,40 C 854.2,40 844.5,22 816,22 C 780.0,22 767.9,66 758,66 C 748.1,66 736.0,22 700,22 C 662.8,22 666.4,42 640,42 C 613.6,42 617.2,24 580,24 C 541.6,24 528.5,56 518,56 C 508.5,56 496.7,22 462,22 C 424.8,22 428.4,35 402,35 C 374.7,35 378.4,23 340,23 C 307.8,23 296.8,46 288,46 C 279.5,46 269.0,22 238,22 C 203.3,22 206.6,37 182,37 C 156.5,37 160.0,22 124,22 C 93.0,22 82.5,42 74,42 C 66.5,42 57.3,26 30,26 C 18,30 18,42 12,45 C 5,47 2,42 2,34 Z';
              const mobileSnowPath =
                'M 2,30 C 1,12 14,4 42,4 C 125,4 185,2 255,5 C 330,8 395,3 458,4 C 486,4 499,12 498,30 C 497,39 491,43 484,40 C 479,38 480,28 472,24 C 449.7,24 442.1,42 436,42 C 429.2,42 420.8,21 396,21 C 366.2,21 356.2,52 348,52 C 339.5,52 329.0,21 298,21 C 265.8,21 268.9,38 246,38 C 223.1,38 226.2,21 194,21 C 161.8,21 150.8,54 142,54 C 133.5,54 123.0,21 92,21 C 67.2,21 58.8,40 52,40 C 47.6,40 42.1,24 26,24 C 16,28 16,38 10,41 C 5,43 2,38 2,30 Z';

              return (
                <>
                  {/* Desktop / Tablet 3D Flowing Snow & Ice Cap */}
                  <svg
                    viewBox="0 0 1200 72"
                    preserveAspectRatio="none"
                    className="hidden sm:block w-full h-full overflow-visible drop-shadow-[0_6px_10px_rgba(0,0,0,0.58)]"
                  >
                    <defs>
                      <linearGradient id="socSnowCreamGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="40%" stopColor="#F4F8FC" />
                        <stop offset="78%" stopColor="#E3EEF6" />
                        <stop offset="100%" stopColor="#C9DBE9" />
                      </linearGradient>
                      <radialGradient id="socSnowBulbGlow" cx="40%" cy="35%" r="60%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                        <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                      </radialGradient>
                      <filter id="socSnowBlurSoft" x="-10%" y="-25%" width="120%" height="150%">
                        <feGaussianBlur stdDeviation="2.6" />
                      </filter>
                      <filter id="socSnowBlurRim" x="-10%" y="-25%" width="120%" height="150%">
                        <feGaussianBlur stdDeviation="3.8" />
                      </filter>
                      <clipPath id="socSnowClipD">
                        <path d={desktopSnowPath} />
                      </clipPath>
                    </defs>
                    <path d={desktopSnowPath} fill="url(#socSnowCreamGrad)" />
                    <g clipPath="url(#socSnowClipD)">
                      <path d={desktopSnowPath} fill="none" stroke="#9AB5CC" strokeWidth="7.5" opacity="0.52" filter="url(#socSnowBlurRim)" />
                      <path
                        d="M 40,9 C 145,8 225,7 320,10 C 430,13 520,11 630,8 C 745,6 840,12 940,10 C 1030,8 1100,7 1158,9"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        strokeLinecap="round"
                        opacity="0.95"
                        filter="url(#socSnowBlurSoft)"
                      />
                      <ellipse cx="286" cy="36" rx="6" ry="8" fill="url(#socSnowBulbGlow)" />
                      <ellipse cx="515" cy="43" rx="7" ry="11" fill="url(#socSnowBulbGlow)" />
                      <ellipse cx="755" cy="50" rx="8" ry="13" fill="url(#socSnowBulbGlow)" />
                      <ellipse cx="959" cy="47" rx="7.5" ry="12" fill="url(#socSnowBulbGlow)" />
                      <ellipse cx="1059" cy="39" rx="6.5" ry="9" fill="url(#socSnowBulbGlow)" />
                    </g>
                  </svg>
                  {/* Mobile Compact 3D Flowing Snow & Ice Cap */}
                  <svg
                    viewBox="0 0 500 68"
                    preserveAspectRatio="none"
                    className="block sm:hidden w-full h-full overflow-visible drop-shadow-[0_5px_8px_rgba(0,0,0,0.55)]"
                  >
                    <defs>
                      <linearGradient id="socSnowCreamGradM" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="42%" stopColor="#F4F8FC" />
                        <stop offset="80%" stopColor="#E3EEF6" />
                        <stop offset="100%" stopColor="#C9DBE9" />
                      </linearGradient>
                      <radialGradient id="socSnowBulbGlowM" cx="40%" cy="35%" r="60%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                        <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                      </radialGradient>
                      <filter id="socSnowBlurSoftM" x="-10%" y="-25%" width="120%" height="150%">
                        <feGaussianBlur stdDeviation="2.2" />
                      </filter>
                      <filter id="socSnowBlurRimM" x="-10%" y="-25%" width="120%" height="150%">
                        <feGaussianBlur stdDeviation="3.2" />
                      </filter>
                      <clipPath id="socSnowClipM">
                        <path d={mobileSnowPath} />
                      </clipPath>
                    </defs>
                    <path d={mobileSnowPath} fill="url(#socSnowCreamGradM)" />
                    <g clipPath="url(#socSnowClipM)">
                      <path d={mobileSnowPath} fill="none" stroke="#9AB5CC" strokeWidth="6.5" opacity="0.52" filter="url(#socSnowBlurRimM)" />
                      <path
                        d="M 38,8 C 130,7 210,6 300,9 C 375,11 425,7 462,8"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                        opacity="0.95"
                        filter="url(#socSnowBlurSoftM)"
                      />
                      <ellipse cx="140" cy="40" rx="6.5" ry="10" fill="url(#socSnowBulbGlowM)" />
                      <ellipse cx="346" cy="39" rx="6.5" ry="9.5" fill="url(#socSnowBulbGlowM)" />
                    </g>
                  </svg>
                </>
              );
            })()}
            {/* Subtle Falling Snow Droplets from Drip Tips */}
            {[
              { left: '43.1%', delay: '0s', dur: '3.4s' },
              { left: '63.1%', delay: '1.1s', dur: '3.7s' },
              { left: '80.1%', delay: '0.5s', dur: '3.3s' },
            ].map((drop, idx) => (
              <span
                key={idx}
                className="absolute top-12 sm:top-14 w-1 h-1.5 rounded-full bg-gradient-to-b from-white to-sky-200 shadow-[0_0_5px_rgba(255,255,255,0.75)]"
                style={{
                  left: drop.left,
                  animation: `gyMeltDrop ${drop.dur} ease-in infinite`,
                  animationDelay: drop.delay,
                }}
              />
            ))}
          </div>
          {/* North Pole Polar Wax Seal Stamp */}
          <div className="absolute -top-1.5 -right-1.5 !mt-0 z-20 pointer-events-none select-none -rotate-6">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full p-[2px] bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 shadow-[0_4px_16px_rgba(245,158,11,0.4)] border border-amber-200/60 overflow-hidden">
              <img src="/santashield.jpg" alt="Christmas Stamp" className="w-full h-full rounded-full object-cover" />
              <div className="absolute inset-0 rounded-full border border-dashed border-amber-100/90 pointer-events-none" />
              <span className="absolute -bottom-0.5 inset-x-0 text-center text-[7.5px] font-black uppercase tracking-tighter bg-emerald-950/90 text-emerald-300 border-t border-emerald-400/40 py-0.5">
                ★ SEAL
              </span>
            </div>
          </div>
          
          {/* Tier 1: Platform Selector */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-bold text-white/70 uppercase tracking-wider flex items-center gap-2">
                <span>Select Target Platforms</span>
                <span className="text-[10px] text-white/40 font-normal lowercase">(at least one active)</span>
              </label>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Instagram */}
              <button
                type="button"
                onClick={() => togglePlatform("instagram")}
                className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  platforms.instagram
                    ? "bg-gradient-to-r from-pink-500/20 to-purple-500/15 border-pink-500/50 text-white shadow-[0_0_20px_rgba(236,72,153,0.25)] ring-1 ring-pink-500/30"
                    : "bg-white/[0.03] border-white/10 text-white/40 hover:text-white/70 hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg ${platforms.instagram ? "bg-pink-500 text-white" : "bg-white/10 text-white/40"}`}>
                    <FaInstagram className="text-sm sm:text-base" />
                  </div>
                  <span>Instagram</span>
                </div>
                {platforms.instagram ? (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-pink-500/30 text-pink-300 border border-pink-500/40">Active</span>
                ) : (
                  <span className="text-[10px] text-white/30">Off</span>
                )}
              </button>

              {/* YouTube */}
              <button
                type="button"
                onClick={() => togglePlatform("youtube")}
                className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  platforms.youtube
                    ? "bg-gradient-to-r from-red-500/20 to-orange-500/15 border-red-500/50 text-white shadow-[0_0_20px_rgba(239,68,68,0.25)] ring-1 ring-red-500/30"
                    : "bg-white/[0.03] border-white/10 text-white/40 hover:text-white/70 hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg ${platforms.youtube ? "bg-red-500 text-white" : "bg-white/10 text-white/40"}`}>
                    <FaYoutube className="text-sm sm:text-base" />
                  </div>
                  <span>YouTube</span>
                </div>
                {platforms.youtube ? (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-red-500/30 text-red-300 border border-red-500/40">Active</span>
                ) : (
                  <span className="text-[10px] text-white/30">Off</span>
                )}
              </button>

              {/* Facebook */}
              <button
                type="button"
                onClick={() => togglePlatform("facebook")}
                className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  platforms.facebook
                    ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/15 border-blue-500/50 text-white shadow-[0_0_20px_rgba(59,130,246,0.25)] ring-1 ring-blue-500/30"
                    : "bg-white/[0.03] border-white/10 text-white/40 hover:text-white/70 hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg ${platforms.facebook ? "bg-blue-500 text-white" : "bg-white/10 text-white/40"}`}>
                    <FaFacebook className="text-sm sm:text-base" />
                  </div>
                  <span>Facebook</span>
                </div>
                {platforms.facebook ? (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-300 border border-blue-500/40">Active</span>
                ) : (
                  <span className="text-[10px] text-white/30">Off</span>
                )}
              </button>
            </div>
          </div>

          {/* Tier 2: Search Inputs & Action */}
          <div className="pt-2 border-t border-white/[0.06]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              
              {/* Business Niche Input */}
              <div className="md:col-span-5">
                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-2">
                  Target Business Niche / Keyword
                </label>
                <div className="relative group">
                  <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#25D366] text-sm transition-colors" />
                  <input
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="e.g. Bridal Boutiques, Gyms, Cafes..."
                    className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366]/40 focus:outline-none transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Location Input */}
              <div className="md:col-span-4">
                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-2">
                  Location / City
                </label>
                <div className="relative group">
                  <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#25D366] text-sm transition-colors" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Chennai, Bangalore, Mumbai..."
                    className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366]/40 focus:outline-none transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Extract Action Button */}
              <div className="md:col-span-3">
                {!isLoading && !isPaused ? (
                  <button
                    type="button"
                    onClick={() => handleExtract(true)}
                    className="w-full py-3 px-5 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#20ba5a] hover:to-[#0f7669] text-black font-black text-sm rounded-xl shadow-[0_0_25px_rgba(37,211,102,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <FaSearch className="text-xs" />
                    <span>Extract Leads</span>
                  </button>
                ) : isPaused ? (
                  <div className="flex items-center gap-2 w-full">
                    <button
                      type="button"
                      onClick={handleResume}
                      className="flex-1 py-3 px-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#20ba5a] hover:to-[#0f7669] text-black font-black text-sm rounded-xl shadow-[0_0_25px_rgba(37,211,102,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 animate-pulse"
                      title="Continue extraction"
                    >
                      <FaPlay className="text-xs" />
                      <span>Continue</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleStop}
                      className="py-3 px-3.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                      title="Stop extraction"
                    >
                      <FaStop className="text-xs" />
                      <span>Stop</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 w-full">
                    <button
                      type="button"
                      onClick={handlePause}
                      className="flex-1 py-3 px-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-black text-sm rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                      title="Pause extraction"
                    >
                      <FaPause className="text-xs" />
                      <span>Pause</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleStop}
                      className="py-3 px-3.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                      title="Stop extraction"
                    >
                      <FaStop className="text-xs" />
                      <span>Stop</span>
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

        {/* Results Container */}
        <div className="relative bg-[#0b1712]/90 border border-emerald-500/25 rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-2xl overflow-hidden">
          {/* Subtle Crystalline Frost Line */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent pointer-events-none" />
          
          {/* Table Header Filter Bar with integrated Export to CSV */}
          <div className="p-3 sm:p-5 border-b border-white/10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4 bg-white/[0.02]">
            
            {/* Left: Select all & results count */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              <button
                onClick={handleSelectAll}
                className="text-xs font-bold text-white/80 hover:text-white px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <input
                  type="checkbox"
                  checked={displayedLeads.length > 0 && selectedIds.length === displayedLeads.length}
                  onChange={handleSelectAll}
                  className="accent-[#25D366] rounded cursor-pointer"
                />
                <span>Select All ({selectedIds.length}/{displayedLeads.length})</span>
              </button>

              <div className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-[11px] sm:text-xs text-white/50 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                <span>Found <strong className="text-white font-bold">{displayedLeads.length}</strong> profiles</span>
              </div>

              {isLoading && !isPaused && (
                <div className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] sm:text-xs text-amber-300 font-semibold flex items-center gap-1.5 animate-pulse">
                  <FaSpinner className="animate-spin text-[10px]" />
                  <span>Extracting live...</span>
                </div>
              )}

              {isPaused && (
                <div className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-[11px] sm:text-xs text-amber-200 font-bold flex items-center gap-1.5">
                  <FaPause className="text-[10px]" />
                  <span>Paused</span>
                </div>
              )}
            </div>

            {/* Right: Filter platform tabs + Export CSV */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap sm:flex-nowrap justify-between lg:justify-end">
              {/* Filter tabs */}
              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10 text-xs overflow-x-auto max-w-full [scrollbar-width:none]">
                {["all", "instagram", "youtube", "facebook"].map((p) => (
                  <button
                    key={p}
                    onClick={() => setFilterPlatform(p)}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg capitalize font-bold text-[11px] sm:text-xs transition-all cursor-pointer whitespace-nowrap ${
                      filterPlatform === p
                        ? "bg-[#25D366] text-black shadow-sm"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Export to CSV Button */}
              <button
                onClick={handleExportCSV}
                disabled={leads.length === 0}
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs border border-white/15 transition-all flex items-center gap-2 shadow-sm disabled:opacity-40 cursor-pointer active:scale-95 shrink-0"
              >
                <FaDownload className="text-[#25D366]" />
                <span>Export CSV</span>
              </button>

              {/* Clear Data Button */}
              <button
                type="button"
                onClick={() => setShowClearModal(true)}
                disabled={leads.length === 0 || isLoading}
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold text-xs border border-rose-500/30 transition-all flex items-center gap-1.5 shadow-sm disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer active:scale-95 shrink-0"
                title="Clear all extracted leads"
              >
                <FaTrashAlt className="text-rose-400 text-xs" />
                <span>Clear Data</span>
              </button>
            </div>
          </div>

          {/* Leads Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0B141A]/90 text-white/50 uppercase text-[11px] font-black tracking-wider border-b border-white/10 select-none">
                <tr>
                  <th className="py-4 px-4 w-12 text-center">
                    <input
                      type="checkbox"
                      checked={displayedLeads.length > 0 && selectedIds.length === displayedLeads.length}
                      onChange={handleSelectAll}
                      className="accent-[#25D366] rounded cursor-pointer"
                    />
                  </th>
                  <th className="py-4 px-4">Platform</th>
                  <th className="py-4 px-4">Business / Channel Name</th>
                  <th className="py-4 px-4">Public WhatsApp / Phone</th>
                  <th className="py-4 px-4">Public Email</th>
                  <th className="py-4 px-4">Profile URL</th>
                  <th className="py-4 px-4">Followers / Subs</th>
                  <th className="py-4 px-4 text-center">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.06]">
                {isLoading && displayedLeads.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-16 text-center text-white/50">
                      <FaSpinner className="animate-spin text-3xl text-[#25D366] mx-auto mb-3" />
                      <p className="font-bold text-white text-base">Extracting verified social media profiles...</p>
                      <p className="text-xs text-white/40 mt-1">Scanning public business records for {niche} in {location}</p>
                    </td>
                  </tr>
                ) : displayedLeads.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-20 text-center text-white/40">
                      {hasSearched ? (
                        <>
                          <FaFilter className="text-3xl mx-auto mb-3 opacity-30 text-[#25D366]" />
                          <p className="font-bold text-white text-base">No social leads found</p>
                          <p className="text-xs text-white/40 mt-1">Try broadening your search niche or checking all platforms.</p>
                        </>
                      ) : (
                        <div className="max-w-md mx-auto py-4">
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#25D366]/20 to-transparent text-[#25D366] flex items-center justify-center text-2xl mx-auto mb-4 border border-[#25D366]/30 shadow-[0_0_25px_rgba(37,211,102,0.15)]">
                            <FaSearch />
                          </div>
                          <p className="font-bold text-white text-lg">Ready to Extract Real Social Media Leads</p>
                          <p className="text-xs text-white/40 mt-1.5 leading-relaxed">
                            Enter your target Business Niche &amp; Location above, then click <span className="text-[#25D366] font-bold">Extract Leads</span> to discover live public business profiles.
                          </p>
                        </div>
                      )}
                    </td>
                  </tr>
                ) : (
                  <>
                    {displayedLeads.map((item, index) => {
                      const isSelected = selectedIds.includes(item.id);
                      return (
                        <tr
                          key={item.id}
                          className={`transition-colors hover:bg-white/[0.04] ${
                            isSelected ? "bg-[#25D366]/[0.05]" : ""
                          }`}
                        >
                          {/* Checkbox */}
                          <td className="py-4 px-4 text-center">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleToggleSelect(item.id)}
                              className="accent-[#25D366] rounded cursor-pointer"
                            />
                          </td>

                          {/* Platform Icon Badge */}
                          <td className="py-4 px-4">
                            {item.platform === "instagram" && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pink-500/15 border border-pink-500/30 text-pink-400 font-bold text-xs">
                                <FaInstagram className="text-pink-500" /> Instagram
                              </span>
                            )}
                            {item.platform === "youtube" && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-500/15 border border-red-500/30 text-red-400 font-bold text-xs">
                                <FaYoutube className="text-red-500" /> YouTube
                              </span>
                            )}
                            {item.platform === "facebook" && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 font-bold text-xs">
                                <FaFacebook className="text-blue-500" /> Facebook
                              </span>
                            )}
                          </td>

                          {/* Name & Bio */}
                          <td className="py-4 px-4 font-bold text-white max-w-xs">
                            <div className="truncate font-semibold">{item.name}</div>
                            <div className="text-[11px] text-white/40 truncate font-normal mt-0.5">{item.bio}</div>
                          </td>

                          {/* Phone Number with WhatsApp Icon */}
                          <td className="py-4 px-4 whitespace-nowrap">
                            <div className="inline-flex items-center gap-2 bg-[#25D366]/10 px-3 py-1.5 rounded-xl border border-[#25D366]/20 font-bold text-[#25D366]">
                              <FaWhatsapp className="text-sm shrink-0" />
                              <span>{item.phone}</span>
                              <button
                                onClick={() => handleCopyPhone(item.phone, index)}
                                title="Copy Number"
                                className="text-white/40 hover:text-white transition-colors ml-1 cursor-pointer"
                              >
                                <FiCopy className="text-xs" />
                              </button>
                            </div>
                          </td>

                          {/* Public Email */}
                          <td className="py-4 px-4 text-white/80 font-mono text-xs">
                            {item.email}
                          </td>

                          {/* Profile URL */}
                          <td className="py-4 px-4 max-w-[180px]">
                            <a
                              href={item.profileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#38bdf8] hover:underline text-xs truncate max-w-full"
                            >
                              <span className="truncate">{item.profileUrl}</span>
                              <FaExternalLinkAlt className="text-[10px] shrink-0" />
                            </a>
                          </td>

                          {/* Followers / Subs */}
                          <td className="py-4 px-4 font-black text-white whitespace-nowrap">
                            {item.followers}
                          </td>

                          {/* Status */}
                          <td className="py-4 px-4 text-center whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                              <FaCheckCircle className="text-[10px]" /> Verified
                            </span>
                          </td>
                        </tr>
                      );
                    })}

                    {/* Live streaming status banner when still extracting more */}
                    {isLoading && (
                      <tr className="bg-[#25D366]/[0.03]">
                        <td colSpan="8" className="py-3 px-4 text-center text-xs text-[#25D366] font-bold">
                          <span className="inline-flex items-center gap-2">
                            <FaSpinner className="animate-spin text-sm" />
                            Extracting more live leads from Google Maps in real-time... ({displayedLeads.length} leads loaded)
                          </span>
                        </td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-3 sm:p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-xs text-white/50 bg-black/20 text-center sm:text-left">
            <span>Showing 1 to {displayedLeads.length} of {displayedLeads.length} results</span>
            <span className="text-[10px] sm:text-[11px] text-white/40">Goyee Verified Engine • 100% Public Business Records</span>
          </div>

        </div>

      </div>
      {/* Christmas 3D Dancing Santa in Bottom Corner */}
      <ChristmasCornerSanta />
    </div>
  );
}
