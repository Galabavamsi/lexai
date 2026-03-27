"use client";

import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface RiskHeatmapProps {
  clauses: any[];
}

export default function RiskHeatmap({ clauses }: RiskHeatmapProps) {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current || clauses.length === 0) return;

    const myChart = echarts.init(chartRef.current, 'dark');

    // Transform clause data for heatmap
    // X-axis: Clauses
    // Y-axis: Risk Dimensions
    const xData = clauses.map(c => `Clause ${c.page || 'N/A'}`);
    const yData = ['Severity', 'Frequency', 'Ambiguity', 'Exposure'];

    const heatmapData = [];
    clauses.forEach((c, xIdx) => {
        const dim = c.risk_dimensions;
        if(dim) {
            heatmapData.push([xIdx, 0, dim.severity]);
            heatmapData.push([xIdx, 1, dim.frequency]);
            heatmapData.push([xIdx, 2, dim.ambiguity]);
            heatmapData.push([xIdx, 3, dim.legal_exposure]);
        }
    });

    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        position: 'top'
      },
      grid: {
        height: '60%',
        top: '10%'
      },
      xAxis: {
        type: 'category',
        data: xData,
        splitArea: { show: true }
      },
      yAxis: {
        type: 'category',
        data: yData,
        splitArea: { show: true }
      },
      visualMap: {
        min: 0,
        max: 100,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: '5%',
        inRange: {
          color: ['#00FF00', '#FFFF00', '#FF0000']
        }
      },
      series: [
        {
          name: 'Risk Score',
          type: 'heatmap',
          data: heatmapData,
          label: { show: true },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }
      ]
    };

    myChart.setOption(option);

    const handleResize = () => myChart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      myChart.dispose();
      window.removeEventListener('resize', handleResize);
    };
  }, [clauses]);

  return <div ref={chartRef} className="w-full h-96 border border-gray-700 rounded-xl" />;
}
