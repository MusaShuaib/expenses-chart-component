type ExpenseBarProps = {
  day: string;
  amount: number;
  height: number;
  isToday: boolean;
};

function ExpenseBar({ day, amount, height, isToday }: ExpenseBarProps) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2">
      <div className="group relative flex h-48 w-full items-end">
        <span
          className="absolute -top-8 left-1/2 hidden -translate-x-1/2 rounded bg-brown-950
        px-2 py-1 text-sm text-white group-hover:block"
        >
          ${amount}
        </span>

        <div
          style={{ height: `${height}%` }}
          className={`w-full cursor-pointer rounded-t-md ${
            isToday ? "bg-cyan-500" : "bg-red-400 hover:bg-red-300"
          }`}
        />
      </div>

      <span className="text-sm text-gray-500">{day}</span>
    </div>
  );
}

export default ExpenseBar;
