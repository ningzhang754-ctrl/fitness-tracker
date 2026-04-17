import { useState } from "react";

function RecordsTable({ records, onDeleteRecord, onExportData }) {
  const [showAllRecords, setShowAllRecords] = useState(false);

  // 显示前 5 条或者全部
  const displayedRecords = showAllRecords ? records : records.slice(0, 5);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md mt-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-4">
        <h2 className="text-xl font-bold text-gray-900">历史记录</h2>

        <div className="flex gap-2">
          <button
            onClick={onExportData}
            className="bg-amber-500 hover:bg-amber-600 text-white rounded-xl px-4 py-2 transition"
          >
            导出 Excel
          </button>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="text-center text-gray-400 py-8">
          暂无记录，先添加第一条吧
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-sm text-gray-500">
                  <th className="py-2 px-3">日期</th>
                  <th className="py-2 px-3">体重</th>
                  <th className="py-2 px-3">排便</th>
                  <th className="py-2 px-3">加餐热量</th>
                  <th className="py-2 px-3">摄入热量</th>
                  <th className="py-2 px-3">消耗热量</th>
                  <th className="py-2 px-3">热量差</th>
                  <th className="py-2 px-3">操作</th>
                </tr>
              </thead>

              <tbody>
                {displayedRecords.map((record) => (
                  <tr key={record.id} className="bg-gray-50 rounded-xl">
                    <td className="py-3 px-3">{record.date}</td>
                    <td className="py-3 px-3">
                      {record.weight ? `${record.weight} kg` : "--"}
                    </td>
                    <td className="py-3 px-3">{record.bowelMovement}</td>
                    <td className="py-3 px-3">{record.snacksCalories ?? 0} 卡</td>
                    <td className="py-3 px-3">{record.intake} 卡</td>
                    <td className="py-3 px-3">{record.burn} 卡</td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-1 rounded-full text-sm ${
                          record.deficit >= 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {record.deficit >= 0 ? "+" : ""}
                        {record.deficit} 卡
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => onDeleteRecord(record.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {records.length > 5 && (
            <div className="flex justify-center mt-4">
              <button
                onClick={() => setShowAllRecords(!showAllRecords)}
                className="bg-gray-200 px-4 py-2 rounded-xl hover:bg-gray-300"
              >
                {showAllRecords ? "收起记录" : "展开更多"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default RecordsTable;