import ExpenseChart from "./ExpenseChart";
import SpendingSummary from "./SpendingSummary";

function SpendingCard() {
  return (
    <section className="rounded-xl bg-white p-6">
      <h1 className="mb-8 text-2xl font-bold text-brown-950">
        Spending - Last 7 days
      </h1>
      <ExpenseChart />

      <div className="mt-8">
        <SpendingSummary />
      </div>
    </section>
  );
}
export default SpendingCard;
