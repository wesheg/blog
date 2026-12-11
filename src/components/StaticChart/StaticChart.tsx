import * as echarts from "echarts";
import { useEffect, useRef } from "react";
import type { EChartsOption } from "echarts";

type ChartProps = {
  /** Path to local JSON that can be parsed as EChartsOption */
  source: string;
};

export const StaticChart = ({ source }: ChartProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chart = echarts.init(ref.current);

    const populateChart = async () => {
      const response = await fetch(source);
      const data = (await response.json()) as EChartsOption;
      chart.setOption(data);
    };

    populateChart();
    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      chart.dispose();
      window.removeEventListener("resize", handleResize);
    };
  }, [source]);

  return <div ref={ref} style={{ width: "100%", height: 400 }} />;
};
