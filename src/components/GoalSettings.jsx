function GoalSettings() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <h2 className="text-xl font-bold text-gray-900 mb-4">个人设置</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">目标体重 (kg)</label>
          <input
            type="number"
            placeholder="输入目标体重"
            className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">每日热量目标 (卡)</label>
          <input
            type="number"
            placeholder="输入每日热量目标"
            className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">基础代谢率 (卡)</label>
          <input
            type="number"
            placeholder="例如：1500"
            className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button className="w-full bg-amber-500 hover:bg-amber-600 text-white rounded-xl py-2 transition">
          保存设置
        </button>
      </div>
    </div>
  );
}

export default GoalSettings;