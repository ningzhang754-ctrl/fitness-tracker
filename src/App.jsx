import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import Header from "./components/Header";
import StatsPanel from "./components/StatsPanel";
import GoalSettings from "./components/GoalSettings";
import RecordForm from "./components/RecordForm";
import RecordsTable from "./components/RecordsTable";
import WeightChart from "./components/WeightChart";

function App() {
  const [records, setRecords] = useState(() => {
    const savedRecords = localStorage.getItem("fitness-records");
    return savedRecords ? JSON.parse(savedRecords) : [];
  });

  useEffect(() => {
    localStorage.setItem("fitness-records", JSON.stringify(records));
  }, [records]);

  function handleAddRecord(newRecord) {
    setRecords((prev) => [newRecord, ...prev]);
  }

  function handleDeleteRecord(id) {
    setRecords((prev) => prev.filter((record) => record.id !== id));
  }

  function handleExportData() {
    const exportData = records.map((record) => ({
      日期: record.date,
      体重: record.weight || "",
      排便情况: record.bowelMovement,
      早餐热量: record.breakfastCalories ?? 0,
      午餐热量: record.lunchCalories ?? 0,
      晚餐热量: record.dinnerCalories ?? 0,
      加餐热量: record.snacksCalories ?? 0,
      总摄入热量: record.intake,
      总消耗热量: record.burn,
      热量差: record.deficit,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "减脂记录");

    const now = new Date();
    const fileName = `fitness-records-${
      now.getFullYear()
    }-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")}.xlsx`;

    XLSX.writeFile(workbook, fileName);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <StatsPanel records={records} />
            <GoalSettings />
          </div>

          <div className="lg:col-span-2">
            <RecordForm onAddRecord={handleAddRecord} />
            <WeightChart records={records} />
            <RecordsTable
              records={records}
              onDeleteRecord={handleDeleteRecord}
              onExportData={handleExportData}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;