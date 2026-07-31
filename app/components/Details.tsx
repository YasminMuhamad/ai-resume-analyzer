import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
} from './Accordion'
import { cn } from '~/lib/utils'

interface DetailsProps {
  feedback: Feedback
}

interface ScoreBadgeProps {
  score: number
}

interface CategoryHeaderProps {
  title: string
  categoryScore: number
}

interface CategoryContentProps {
  tips: { type: 'good' | 'improve'; tip: string; explanation: string }[]
}

const ScoreBadge = ({ score }: ScoreBadgeProps) => {
  const normalizedScore = Math.max(0, Math.min(100, score))

  const styles =
    normalizedScore > 69
      ? 'border-green-200 bg-green-100 text-green-700'
      : normalizedScore > 39
        ? 'border-yellow-200 bg-yellow-100 text-yellow-700'
        : 'border-red-200 bg-red-100 text-red-700'

  return (
    <div className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-sm font-semibold', styles)}>
      {normalizedScore > 69 ? (
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 011.414-1.414L8.5 11.586l6.793-6.793a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      ) : null}
      <span>{normalizedScore}/100</span>
    </div>
  )
}

const CategoryHeader = ({ title, categoryScore }: CategoryHeaderProps) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <h3 className="text-base font-semibold text-gray-800">{title}</h3>
      <ScoreBadge score={categoryScore} />
    </div>
  )
}

const CategoryContent = ({ tips }: CategoryContentProps) => {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        {tips.map((tip, index) => (
          <div
            key={`${tip.type}-${index}`}
            className="flex items-start gap-2 rounded-lg border border-gray-200 bg-white p-3 shadow-sm"
          >
            <div
              className={cn(
                'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full',
                tip.type === 'good'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-amber-100 text-amber-700'
              )}
            >
              {tip.type === 'good' ? (
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 011.414-1.414L8.5 11.586l6.793-6.793a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 3a1 1 0 011 1v5.586l2.293-2.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L9 9.586V4a1 1 0 011-1z" />
                </svg>
              )}
            </div>
            <p className="text-sm font-medium text-gray-700">{tip.tip}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {tips.map((tip, index) => (
          <div
            key={`${tip.type}-${index}-explanation`}
            className={cn(
              'rounded-xl border p-3 text-sm',
              tip.type === 'good'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-amber-200 bg-amber-50 text-amber-800'
            )}
          >
            <p className="font-semibold capitalize">{tip.type === 'good' ? 'Strength' : 'Improvement'}</p>
            <p className="mt-1">{tip.explanation}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const Details = ({ feedback }: DetailsProps) => {
  const categories = [
    { key: 'toneAndStyle' as const, title: 'Tone & Style' },
    { key: 'content' as const, title: 'Content' },
    { key: 'structure' as const, title: 'Structure' },
    { key: 'skills' as const, title: 'Skills' },
  ]

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">Detailed Feedback</h2>

      <Accordion defaultOpen="toneAndStyle" className="w-full">
        {categories.map((category) => {
          const categoryFeedback = feedback[category.key]

          return (
            <AccordionItem key={category.key} id={category.key} className="rounded-xl border border-gray-200 bg-gray-50/70">
              <AccordionHeader itemId={category.key} className="px-4 py-3">
                <CategoryHeader title={category.title} categoryScore={categoryFeedback.score} />
              </AccordionHeader>
              <AccordionContent itemId={category.key} className="px-2 pb-3">
                <CategoryContent tips={categoryFeedback.tips} />
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}

export default Details