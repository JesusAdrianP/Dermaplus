import ReactECharts from "echarts-for-react";
import { treatments } from "../../data/dashboardData";

export default function TreatmentsChart() {
  const option = {
    title: {
      text: "Tratamientos más solicitados",
      left: "center",
    },
    tooltip: {
      trigger: "item",
    },
    series: [
      {
        type: "pie",
        radius: "60%",
        data: treatments,
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 300 }} />;
}
