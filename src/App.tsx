import BalanceCard from "./components/BalanceCard";
import SpendingCard from "./components/SpendingCard";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-orange-50 px-4 py-10">
      <div className="w-full max-w-md space-y-5">
        <BalanceCard />
        <SpendingCard />
      </div>
    </main>
  );
}
export default App;
