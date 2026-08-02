import React from 'react'
import ScoreBadge from './ScoreBadge'
import ScoreGauge from './ScoreGauge'

const Category =({ title, score }: { title: string; score: number }) => {
    const textColor = score >= 70 ? 'text-green-600' : score >= 49 ? 'text-yellow-600' : 'text-red-500';
    
    return (
        <div className="resume-summary">
            <div className="category">
                <div className="flex flex-row gap-2 items-center justify-center">
                    <p className="text-base 2xl:text-xl">{title}</p>
                    <ScoreBadge score={score} />
                </div>
            <p className="text-base 2xl:text-xl">
                <span className={textColor}>{score}</span>/100
            </p>
            </div>
        </div>
    )
}

const Summary = ({ feedback }: { feedback: Feedback }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md w-full">
      <div className="flex flex-row items-center p-4 gap-8">
        <ScoreGauge score={feedback.overallScore || 0} />
      </div>
      <div className="flex flex-col p-4 gap-2">
        <h3 className="text-lg font-bold mb-2">Your Resume Score</h3>
        <p className="text-gray-700">
            This score is based on how well your resume matches the job description and how it performs in an ATS scan. A higher score indicates a better match and higher chances of passing through the ATS.
        </p>
      </div>
      
    <Category title="Tone & Style" score={feedback.toneAndStyle.score || 0} />
    <Category title="Content" score={feedback.content.score || 0} />
    <Category title="Structure" score={feedback.structure.score || 0} />
    <Category title="Skills" score={feedback.skills.score || 0} />
    </div>
  )
}

export default Summary