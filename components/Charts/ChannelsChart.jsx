import ReactECharts from "echarts-for-react";
import { channels } from "../../data/dashboardData";

export default function ChannelsChart() {
  const option = {
    title: {
      text: "Canales de captación",
      left: "center",
    },
    tooltip: {
      trigger: "item",
    },
    series: [
      {
        type: "pie",
        radius: "60%",
        data: channels,
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 300 }} />;
}
