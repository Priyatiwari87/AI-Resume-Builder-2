interface ProgressBarProps {
  value: number; // percentage
}

export default function ProgressBar({ value }: ProgressBarProps) {
  return (
    <div className="w-full bg-gray-200 rounded h-4">
      <div
        className="bg-green-500 h-4 rounded"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
}
