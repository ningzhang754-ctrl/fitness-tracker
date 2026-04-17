import { useState, useEffect } from "react";

function RecordForm({ onAddRecord }) {
  const today = new Date().toISOString().split("T")[0];
  const storageKey = "tempRecord";

  const [formData, setFormData] = useState({
    date: today,
    weight: "",
    bowelMovement: "no",
    breakfastCalories: "",
    lunchCalories: "",
    dinnerCalories: "",
    snacksCalories: "",
    exerciseCalories: "",
  });

  // 页面加载时恢复未提交的临时数据
  useEffect(() => {
    const savedTemp = JSON.parse(localStorage.getItem(storageKey) || "{}");
    setFormData((prev) => ({ ...prev, ...savedTemp }));
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    setFormData(newData);

    // 临时保存到 localStorage
    localStorage.setItem(storageKey, JSON.stringify(newData));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const breakfast = Number(formData.breakfastCalories) || 0;
    const lunch = Number(formData.lunchCalories) || 0;
    const dinner = Number(formData.dinnerCalories) || 0;
    const snacks = Number(formData.snacksCalories) || 0;
    const exercise = Number(formData.exerciseCalories) || 0;

    const totalIntake = breakfast + lunch + dinner + snacks;
    const totalBurn = 1500 + exercise;
    const deficit = totalBurn - totalIntake;

    const newRecord = {
      id: Date.now(),
      date: formData.date,
      weight: formData.weight || "",
      bowelMovement: formData.bowelMovement === "yes" ? "是" : "否",
      breakfastCalories: breakfast,
      lunchCalories: lunch,
      dinnerCalories: dinner,
      snacksCalories: snacks,
      intake: totalIntake,
      burn: totalBurn,
      deficit,
    };

    onAddRecord(newRecord);

    // 清空表单和临时存储
    const resetForm = {
      date: today,
      weight: "",
      bowelMovement: "no",
      breakfastCalories: "",
      lunchCalories: "",
      dinnerCalories: "",
      snacksCalories: "",
      exerciseCalories: "",
    };
    setFormData(resetForm);
    localStorage.removeItem(storageKey);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md">
      <h2 className="text-xl font-bold text-gray-900 mb-4">添加今日记录</h2>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">日期</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">体重 (kg)</label>
            <input
              type="number"
              step="0.1"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="例如：57.5"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-2">排便情况</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="bowelMovement"
                value="yes"
                checked={formData.bowelMovement === "yes"}
                onChange={handleChange}
              />
              <span>是</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="bowelMovement"
                value="no"
                checked={formData.bowelMovement === "no"}
                onChange={handleChange}
              />
              <span>否</span>
            </label>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800 mb-3">饮食热量</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="number"
              name="breakfastCalories"
              value={formData.breakfastCalories}
              onChange={handleChange}
              placeholder="早餐热量"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              name="lunchCalories"
              value={formData.lunchCalories}
              onChange={handleChange}
              placeholder="午餐热量"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              name="dinnerCalories"
              value={formData.dinnerCalories}
              onChange={handleChange}
              placeholder="晚餐热量"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              name="snacksCalories"
              value={formData.snacksCalories}
              onChange={handleChange}
              placeholder="加餐热量"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800 mb-3">运动消耗</h3>
          <input
            type="number"
            name="exerciseCalories"
            value={formData.exerciseCalories}
            onChange={handleChange}
            placeholder="运动消耗热量"
            className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl px-4 py-2 transition"
          >
            添加记录
          </button>
        </div>
      </div>
    </form>
  );
}

export default RecordForm;