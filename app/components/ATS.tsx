import React from 'react'

interface ATSProps {
  score: number
  suggestions: { type: 'good' | 'improve'; tip: string }[]
}

const ATS = ({ score, suggestions }: ATSProps) => {
  const gradientClass =
    score > 69
      ? 'from-green-100 to-white'
      : score > 49
        ? 'from-yellow-100 to-white'
        : 'from-red-100 to-white'

  return (
    <div className={`rounded-xl border border-gray-200 bg-gradient-to-br ${gradientClass} p-4 shadow-sm`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">ATS Score</h3>
        <span className="rounded-full bg-white/80 px-3 py-1 text-sm font-medium text-gray-700">
          {score}/100
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {suggestions.map((suggestion, index) => (
          <div key={`${suggestion.type}-${index}`} className="rounded-lg bg-white/70 px-3 py-2 text-sm text-gray-700">
            <p className="font-medium capitalize">{suggestion.type}</p>
            <p>{suggestion.tip}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ATS