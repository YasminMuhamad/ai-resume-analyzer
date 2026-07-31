interface ScoreBadgeProps {
  score: number;
}

const ScoreBadge = ({ score }: ScoreBadgeProps) => {
  const badgeConfig =
    score > 70
      ? {
          label: 'Strong',
          classes: 'bg-badge-green text-badge-green-text',
        }
      : score > 49
        ? {
            label: 'Good Start',
            classes: 'bg-badge-yellow text-badge-yellow-text',
          }
        : {
            label: 'Needs Work',
            classes: 'bg-badge-red text-badge-red-text',
          };

  return (
    <div className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${badgeConfig.classes}`}>
      <p>{badgeConfig.label}</p>
    </div>
  );
};

export default ScoreBadge;
