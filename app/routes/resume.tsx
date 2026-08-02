import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import ATS from '~/components/ATS';
import Details from '~/components/Details';
import Summary from '~/components/Summary';
import ExportFeedbackButton from '~/components/ExportFeedbackButton';
import { usePuterStore } from '~/lib/putur';

export const meta = () => {
  return [
    { title: "Resumind | Review" },
    { name: "description", content: "Detailed overview of your resume" },
  ];
}

const Resume = () => {
  const { id } = useParams();
  const { auth, isLoading, fs, kv } = usePuterStore();
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !auth.isAuthenticated) navigate('/auth?next=/resume/' + id);
  }, [isLoading]);

  useEffect(() => {
    const loadResume = async () => {
      const resume = await kv.get(`resume:${id}`);
      if (!resume) return;
      const data = JSON.parse(resume);
      const resumeBlob = await fs.read(data.resumePath);
      if (!resumeBlob) return;

      const pdfBlob = new Blob([resumeBlob], { type: 'application/pdf' });
      const resumeUrl = URL.createObjectURL(pdfBlob);
      setResumeUrl(resumeUrl);

      const imageBlob = await fs.read(data.imagePath);
      if (!imageBlob) return;
      const imageUrl = URL.createObjectURL(imageBlob);
      setImageUrl(imageUrl);

      setFeedback(data.feedback);
    };
    loadResume();
  }, [id]);

  return (
    <main className="!pt-0 min-h-screen bg-gray-50/50">
      {/* Navbar */}
      <nav className="resume-nav px-4 sm:px-8 py-4">
        <Link to="/" className="back-button inline-flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src="/icons/back.svg" alt="Back" className="w-3 h-3" />
          <span className="text-gray-800 text-sm font-semibold">Back to Home</span>
        </Link>
      </nav>

      {/* Main Container */}
      <div className="flex flex-col lg:flex-row w-full max-w-[1600px] mx-auto min-h-[calc(100vh-80px)]">
        
        {/* Left Section: Resume Preview */}
        <section className="feedback-section lg:w-1/2 w-full bg-[url('/images/bg-small.svg')] bg-cover bg-center p-4 sm:p-6 lg:p-8 flex items-center justify-center lg:sticky lg:top-0 lg:h-[calc(100vh-80px)]">
          {imageUrl && resumeUrl ? (
            <div className="animate-in fade-in duration-700 gradient-border w-full max-w-lg lg:max-w-xl h-auto max-h-[70vh] lg:max-h-[85vh] flex items-center justify-center p-2 rounded-2xl bg-white/80 backdrop-blur-sm shadow-xl">
              <a 
                href={resumeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full h-full flex items-center justify-center overflow-hidden rounded-xl group relative"
              >
                <img
                  src={imageUrl}
                  alt="Resume Preview"
                  className="w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/90 text-xs font-semibold px-3 py-1.5 rounded-full shadow-md text-gray-700">
                    Click to Open PDF
                  </span>
                </div>
              </a>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12">
              <img src="/images/resume-scan-2.gif" alt="Loading preview..." className="w-48 h-48 object-contain" />
              <p className="text-sm text-gray-500 font-medium mt-4">Loading resume preview...</p>
            </div>
          )}
        </section>

        {/* Right Section: Feedback Details */}
        <section id="feedback-content" className="feedback-section lg:w-1/2 w-full p-4 sm:p-6 lg:p-10 flex flex-col gap-6 overflow-y-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-gray-900 font-bold tracking-tight">
                Resume Review
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                AI-generated analysis and optimization tips for your application.
              </p>
            </div>

            {/* Export Button */}
{feedback && (
  <div className="shrink-0" data-html2canvas-ignore="true">
    <ExportFeedbackButton feedback={feedback} />
  </div>
)}
          </div>

          {feedback ? (
            <div className="flex flex-col gap-8 animate-in fade-in duration-700 w-full">
              <Summary feedback={feedback} />
              <ATS score={feedback.ATS?.score || 0} suggestions={feedback.ATS?.tips || []} />
              <Details feedback={feedback} />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16">
              <img src="/images/resume-scan.gif" alt="Analyzing resume..." className="w-full max-w-md" />
              <p className="text-gray-500 font-medium mt-4">Analyzing feedback details...</p>
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default Resume;