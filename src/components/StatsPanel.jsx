function StatsPanel({ records }) {
  const validWeightRecords = records
    .filter((record) => record.weight !== "" && record.weight !== "--" && !isNaN(Number(record.weight)))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const sortedByNewest = [...validWeightRecords].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const initialWeight =
    validWeightRecords.length > 0 ? Number(validWeightRecords[0].weight) : null;

  const currentWeight =
    sortedByNewest.length > 0 ? Number(sortedByNewest[0].weight) : null;

  const weightChange =
    initialWeight !== null && currentWeight !== null
      ? (initialWeight - currentWeight).toFixed(1)
      : null;

  const totalDeficit = records.reduce(
    (sum, record) => sum + (Number(record.deficit) || 0),
    0
  );

  const avgDeficit =
    records.length > 0 ? Math.round(totalDeficit / records.length) : null;

  const totalFatBurned = (totalDeficit / 3500).toFixed(2);

  const uniqueDays = new Set(records.map((record) => record.date)).size;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <h2 className="text-xl font-bold text-gray-900 mb-4">总体统计</h2>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="text-gray-500">初始体重</span>
          <span className="font-medium text-gray-900">
            {initialWeight !== null ? `${initialWeight} kg` : "-- kg"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">当前体重</span>
          <span className="font-medium text-gray-900">
            {currentWeight !== null ? `${currentWeight} kg` : "-- kg"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">体重变化</span>
          <span
            className={`font-medium ${
              weightChange === null
                ? "text-gray-900"
                : Number(weightChange) >= 0
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {weightChange !== null
              ? `${Number(weightChange) >= 0 ? "+" : ""}${weightChange} kg`
              : "-- kg"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">日均热量差</span>
          <span className="font-medium text-gray-900">
            {avgDeficit !== null ? `${avgDeficit} 卡` : "-- 卡"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">累计消耗脂肪</span>
          <span className="font-medium text-gray-900">
            {records.length > 0 ? `${totalFatBurned} 斤` : "-- 斤"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">记录天数</span>
          <span className="font-medium text-gray-900">{uniqueDays} 天</span>
        </div>
      </div>
    </div>
  );
}

export default StatsPanel;