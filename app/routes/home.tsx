import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import ResumeCard from "~/components/ResumeCard";
import { useEffect, useState, useMemo, useRef } from "react";
import { Link } from "react-router";
import { usePuterStore } from "~/lib/putur";
import { sampleResumes } from "~/constants";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart Feedback for Your Dream Job" },
  ];
}

export default function Home() {
  const { auth, kv } = usePuterStore();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loadingResumes, setLoadingResumes] = useState(false);

  // Search and filter state variables
  const [searchQuery, setSearchQuery] = useState("");
  const [scoreFilter, setScoreFilter] = useState<"all" | "high" | "low">("all");

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const scoreOptions = [
    { value: "all", label: "All Ratings" },
    { value: "high", label: "High Score (70+)" },
    { value: "low", label: "Needs Work (< 70)" },
  ];

  // لإغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  // دالة جلب الـ Resumes بعد الإصلاح
  useEffect(() => {
    const fetchResumes = async () => {
      if (!auth.isAuthenticated) return;

      setLoadingResumes(true);

      try {
        const fetchedResumes = (await kv.list('resume:*', true)) as KVItem[];

        const parsedResumes = fetchedResumes?.map((item) => {
          const data = typeof item.value === 'string' ? JSON.parse(item.value) : item.value;
          
          // استخراج الـ id من المفتاح (Key) في حال عدم وجوده بداخل Object الـ JSON
          const extractedId = item.key.replace('resume:', '');

          return {
            ...data,
            id: data.id || extractedId,
          } as Resume;
        });

        setResumes(parsedResumes || []);
      } catch (error) {
        console.error("Error fetching resumes:", error);
      } finally {
        setLoadingResumes(false);
      }
    };

    fetchResumes();
  }, [auth.isAuthenticated, kv]);

  // Compute filtered resumes on state changes
  const filteredResumes = useMemo(() => {
    return resumes.filter((resume) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        (resume.companyName?.toLowerCase().includes(query) ?? false) ||
        (resume.jobTitle?.toLowerCase().includes(query) ?? false);

      const score = resume.feedback?.overallScore ?? 0;
      const matchesScore =
        scoreFilter === "all"
          ? true
          : scoreFilter === "high"
          ? score >= 70
          : score < 70;

      return matchesQuery && matchesScore;
    });
  }, [resumes, searchQuery, scoreFilter]);

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
      <Navbar />

      <section className="main-section">
        <div className="page-heading py-6">
          <h1>Track your Applications & Resume Ratings</h1>
          
          {!auth.isAuthenticated ? (
            <h2>Check out sample resume reviews below or sign in to analyze your own.</h2>
          ) : !loadingResumes && resumes?.length === 0 ? (
            <h2>No resumes found. Upload your first resume to get feedback.</h2>
          ) : (
            <h2>Review your submissions and check AI-powered feedback.</h2>
          )}
        </div>

        {/* 1. Sample Resumes */}
        {!auth.isAuthenticated && (
          <>
            {sampleResumes.length > 0 && (
              <div className="resumes-section">
                {sampleResumes.map((resume) => (
                  <ResumeCard key={resume.id} resume={resume} />
                ))}
              </div>
            )}
          </>
        )}

        {/* 2. User Data Section */}
        {auth.isAuthenticated && (
          <>
            {!loadingResumes && resumes.length > 0 && (
              <div className="w-full max-w-[1200px] flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                {/* Search Input using existing `input` CSS rules */}
                <div className="relative w-full md:w-2/3">
                  <input
                    type="text"
                    placeholder="Search by company or job title..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-200 hover:text-black transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Custom Score Filter Dropdown */}
                <div className="relative w-full md:w-1/3" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full p-4 inset-shadow rounded-2xl bg-white text-dark-200 font-medium flex justify-between items-center cursor-pointer transition-all"
                  >
                    <span>
                      {scoreOptions.find((opt) => opt.value === scoreFilter)?.label}
                    </span>
                    <span className={`transition-transform duration-200 text-xs ${isDropdownOpen ? "rotate-180" : ""}`}>
                      ▼
                    </span>
                  </button>

                  {/* القائمة المنسدلة المصممة */}
                  {isDropdownOpen && (
                    <div className="absolute left-0 right-0 mt-2 bg-white/90 backdrop-blur-md inset-shadow rounded-2xl p-2 z-50 shadow-xl border border-white/50 animate-in fade-in duration-200">
                      {scoreOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setScoreFilter(option.value as "all" | "high" | "low");
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                            scoreFilter === option.value
                              ? "primary-gradient text-white"
                              : "text-dark-200 hover:bg-gray-100/70"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {loadingResumes && (
              <div className="flex flex-col items-center justify-center">
                <img src="/images/resume-scan-2.gif" className="w-[200px]" alt="Loading..." />
              </div>
            )}

            {!loadingResumes && filteredResumes.length > 0 && (
              <div className="resumes-section">
                {filteredResumes.map((resume) => (
                  <ResumeCard key={resume.id} resume={resume} />
                ))}
              </div>
            )}

            {!loadingResumes && resumes.length > 0 && filteredResumes.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 gap-3">
                <p className="text-xl text-dark-200">No resumes match your filter criteria.</p>
                <button
                  onClick={() => { setSearchQuery(""); setScoreFilter("all"); }}
                  className="text-indigo-600 font-semibold cursor-pointer hover:underline"
                >
                  Clear search & filters
                </button>
              </div>
            )}

            {!loadingResumes && resumes?.length === 0 && (
              <div className="flex flex-col items-center justify-center mt-10 gap-4">
                <Link to="/upload" className="primary-button w-fit text-xl font-semibold">
                  Upload Resume
                </Link>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}