import data from "../../data.json";
import ExpenseBar from "./ExpenseBar";

function ExpenseChart() {
  const maxAmount = Math.max(...data.map((item) => item.amount));

  const today = new Date()
    .toLocaleDateString("en-US", { weekday: "short" })
    .toLowerCase();

  return (
    <div className="flex items-end justify-between gap-3">
      {data.map((item) => {
        const height = (item.amount / maxAmount) * 100;

        return (
          <ExpenseBar
            key={item.day}
            day={item.day}
            amount={item.amount}
            height={height}
            isToday={item.day === today}
          />
        );
      })}
    </div>
  );
}

export default ExpenseChart;
