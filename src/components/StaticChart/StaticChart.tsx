"use client";
import * as echarts from "echarts";
import Image from "next/image";
import styles from "./staticChart.module.css";
import { useEffect, useRef, useState } from "react";
import { LoadingSpinner } from "@ui/components";
import type { EChartsOption } from "echarts";

type ChartProps = {
  /** Path to local JSON that can be parsed as EChartsOption */
  source: string;
};

export const StaticChart = ({ source }: ChartProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const chart = echarts.init(ref.current);
    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    const timeout: Promise<void> = new Promise((_, rej) => {
      setTimeout(() => rej(), 5_000);
    });

    const populateChart = async () => {
      const response = await fetch(source);
      if (!response.ok) throw new Error("Error fetching chart data");
      const data = (await response.json()) as EChartsOption;
      chart.setOption(data);
    };

    const renderChart = async () => {
      try {
        await Promise.race([timeout, populateChart()]);
      } catch {
        setIsError(true);
      }
      setIsLoading(false);
    };

    renderChart();

    return () => {
      chart.dispose();
      window.removeEventListener("resize", handleResize);
    };
  }, [source]);

  if (isError) {
    return (
      <div className={styles.outerContainer}>
        <span className={styles.errorMsg}>Error Loading Chart</span>
        <Image
          src="/avatars/error.svg"
          className={styles.errorImg}
          width={100}
          height={100}
          alt="error icon"
        />
      </div>
    );
  }

  return (
    <div className={styles.outerContainer}>
      <div ref={ref} className={styles.chartContainer} />
      {isLoading && (
        <div className={styles.loadingSpinnerContainer}>
          <LoadingSpinner />
        </div>
      )}
    </div>
  );
};
