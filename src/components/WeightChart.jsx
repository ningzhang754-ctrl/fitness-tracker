import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function WeightChart({ records }) {
  const [viewMode, setViewMode] = useState("month");

  const chartData = useMemo(() => {
    const validRecords = records
      .filter(
        (record) =>
          record.date &&
          record.weight !== "" &&
          record.weight !== "--" &&
          !isNaN(Number(record.weight))
      )
      .map((record) => ({
        ...record,
        weight: Number(record.weight),
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (viewMode === "day") {
      return validRecords.map((record) => {
        const dateObj = new Date(record.date);
        const month = dateObj.getMonth() + 1;
        const day = dateObj.getDate();

        return {
          label: `${month}/${day}`,
          weight: record.weight,
          rawDate: record.date,
        };
      });
    }

    const monthlyMap = {};

    validRecords.forEach((record) => {
      const dateObj = new Date(record.date);
      const key = `${dateObj.getFullYear()}-${dateObj.getMonth() + 1}`;
      const monthLabel = `${dateObj.getMonth() + 1}月`;

      monthlyMap[key] = {
        label: monthLabel,
        weight: record.weight,
        rawDate: record.date,
      };
    });

    return Object.values(monthlyMap).sort(
      (a, b) => new Date(a.rawDate) - new Date(b.rawDate)
    );
  }, [records, viewMode]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md mt-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <h2 className="text-xl font-bold text-gray-900">体重趋势图</h2>

        <div className="flex gap-2">
          <button
            onClick={() => setViewMode("day")}
            className={`px-4 py-2 rounded-xl transition ${
              viewMode === "day"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            日视图
          </button>

          <button
            onClick={() => setViewMode("month")}
            className={`px-4 py-2 rounded-xl transition ${
              viewMode === "month"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            月视图
          </button>
        </div>
      </div>

      {chartData.length === 0 ? (
        <div className="text-center text-gray-400 py-8">
          暂无体重数据，添加几条记录后这里会显示曲线图
        </div>
      ) : (
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis domain={["dataMin - 1", "dataMax + 1"]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default WeightChart;