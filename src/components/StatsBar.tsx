import { CheckCircle2, Circle } from 'lucide-react';

type StatsBarProps = {
  activeCount: number;
  completedCount: number;
};

export default function StatsBar({ activeCount, completedCount }: StatsBarProps) {
  const total = activeCount + completedCount;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mb-4 flex flex-col gap-2">
      <div className="flex justify-between text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <Circle size={14} className="text-indigo-400" />
          {activeCount} remaining
        </span>
        <span className="flex items-center gap-1">
          <CheckCircle2 size={14} className="text-green-400" />
          {completedCount} done
        </span>
        <span className="font-semibold text-indigo-600">{percent}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
