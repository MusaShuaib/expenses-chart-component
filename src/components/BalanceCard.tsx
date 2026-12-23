import logo from "/images/logo.svg";
function BalanceCard() {
  return (
    <section className="flex items-center justify-between rounded-xl bg-red-500 p-6 text-white">
      <div>
        <p className="text-sm">My balance</p>
        <h2 className="mt-2 text-2xl font-bold">$921.48</h2>
      </div>
      <img
        src={`${import.meta.env.BASE_URL}images/logo.svg`}
        alt="Logo"
        className="h-10 w-10"
      />
    </section>
  );
}
export default BalanceCard;
