function SpendingSummary() {
  return (
    <div className="flex items-end justify-between border-t border-gray-200 pt-6">
      <div>
        <p className="text-sm text-gray-500">Total this week</p>
        <h2 className="text-3xl font-bold text-brown-950">$47.33</h2>
      </div>

      <div className="text-right">
        <p className="font-bold text-brown-950">+2.4%</p>
        <p className="text-sm text-gray-500">from last month</p>
      </div>
    </div>
  );
}
export default SpendingSummary;
