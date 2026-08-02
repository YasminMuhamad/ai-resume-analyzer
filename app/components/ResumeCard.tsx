import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import ScoreCircle from './ScoreCircle'
import { usePuterStore } from '~/lib/putur';

const ResumeCard = ({ resume: { id, companyName, jobTitle, feedback, imagePath } }: { resume: Resume }) => {
  const { fs, auth } = usePuterStore(); // استدعاء auth مباشرة من الـ Store
  const [resumeUrl, setResumeUrl] = useState('');

  useEffect(() => {
    const loadResume = async () => {
      // 1. إذا لم يكن مسجلاً، فغالباً السيرة هي Sample ورابط الصورة مباشر (موجود بالـ static public folder)
      if (!auth.isAuthenticated) {
        setResumeUrl(imagePath);
        return;
      }

      // 2. إذا كان مسجلاً، يتم قراءة الملف من نظام ملفات Puter fs
      try {
        const blob = await fs.read(imagePath);
        if (blob) {
          const url = URL.createObjectURL(blob);
          setResumeUrl(url);
        } else {
          // Fallback في حالة عدم وجود الملف بالـ FS
          setResumeUrl(imagePath);
        }
      } catch (error) {
        setResumeUrl(imagePath);
      }
    };

    loadResume();
  }, [imagePath, auth.isAuthenticated, fs]);

  return (
    <Link to={`/resume/${id}`} className="resume-card animate-in fade-in duration-1000">
      <div className="resume-card-header flex flex-row items-center justify-between gap-4 w-full">
        <div className="flex flex-col gap-2 pl-2">
          {companyName && <h2 className="!text-black font-bold break-words">{companyName}</h2>}
          {jobTitle && <h3 className="text-lg break-words text-gray-500">{jobTitle}</h3>}
          {!companyName && !jobTitle && <h2 className="!text-black font-bold">Resume</h2>}
        </div>
        <div className="flex-shrink-0">
          <ScoreCircle score={feedback.overallScore} />
        </div>
      </div>
      
      {resumeUrl && (
        <div className="gradient-border animate-in fade-in duration-1000">
          <div className="w-full h-full">
            <img 
              src={resumeUrl}
              alt="Resume"
              className="w-full h-[350px] max-sm:h-[200px] object-cover object-top"
            />
          </div>
        </div>
      )}
    </Link>
  )
}

export default ResumeCard