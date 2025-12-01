import React, { useEffect, useState } from 'react';
import { prepareExpenseBarChartData } from '../../utils/helper';
import CustomBarChart from '../Charts/CustomBarChart';

const Last30DaysExpenses = ({ data }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    console.log("Last 30 Days Expenses RAW DATA:", data);

    const safeData = Array.isArray(data) ? data : [];   // ensure always array
    const result = prepareExpenseBarChartData(safeData);
    setChartData(result);
  }, [data]);  // run ONLY when "data" changes

  return (
    <div className="card col-span-1" style={{ minHeight: "300px" }}>
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Last 30 Days Expenses</h5>
      </div>
      <CustomBarChart data={chartData} />
    </div>
  );
};

export default Last30DaysExpenses;
