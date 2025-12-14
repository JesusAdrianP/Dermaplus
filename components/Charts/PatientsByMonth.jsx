import ReactECharts from "echarts-for-react";
import { patientsByMonth } from "../../data/dashboardData";

export default function PatientsByMonth() {
  const option = {
    title: {
      text: "Pacientes registrados por mes",
    },
    xAxis: {
      type: "category",
      data: patientsByMonth.months,
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        data: patientsByMonth.values,
        type: "bar",
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 300 }} />;
}
