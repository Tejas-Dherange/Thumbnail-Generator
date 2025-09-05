"use client";
import React from 'react';
import { BarChart3 } from 'lucide-react';

const UsageChart = ({ data, className = "" }) => {
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center text-gray-400">
        <div className="text-center">
          <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p>No data to display</p>
        </div>
      </div>
    );
  }

  // Ensure we have at least 2 points for the chart
  const chartData = data.length === 1 ? [data[0], data[0]] : data;
  
  const maxCredits = Math.max(...chartData.map(d => d.creditsUsed), 1);
  const maxInputs = Math.max(...chartData.map(d => d.inputCount), 1);
  
  const chartWidth = 800;
  const chartHeight = 300;
  const padding = 60; // Increased padding for better label spacing
  const innerWidth = chartWidth - 2 * padding;
  const innerHeight = chartHeight - 2 * padding;

  // Create points for the line chart
  const creditPoints = chartData.map((day, index) => {
    const x = chartData.length === 1 ? chartWidth / 2 : 
               padding + (index / (chartData.length - 1)) * innerWidth;
    const y = padding + (1 - day.creditsUsed / maxCredits) * innerHeight;
    return { x, y, value: day.creditsUsed, date: day.date };
  });

  const inputPoints = chartData.map((day, index) => {
    const x = chartData.length === 1 ? chartWidth / 2 : 
               padding + (index / (chartData.length - 1)) * innerWidth;
    const y = padding + (1 - day.inputCount / maxInputs) * innerHeight;
    return { x, y, value: day.inputCount, date: day.date };
  });

  // Create path strings for the lines
  const creditPath = creditPoints.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    return `${path} L ${point.x} ${point.y}`;
  }, '');

  const inputPath = inputPoints.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    return `${path} L ${point.x} ${point.y}`;
  }, '');

  // Create area path for credits (filled area under the line)
  const creditAreaPath = creditPoints.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${chartHeight - padding}`;
    if (index === 1) return `${path} L ${creditPoints[0].x} ${creditPoints[0].y} L ${point.x} ${point.y}`;
    return `${path} L ${point.x} ${point.y}`;
  }, '') + ` L ${creditPoints[creditPoints.length - 1].x} ${chartHeight - padding} Z`;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="relative bg-gray-900/30 rounded-lg p-4">
        <style dangerouslySetInnerHTML={{
          __html: `
            @keyframes drawLine {
              from { stroke-dashoffset: 1000; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 0.7; }
            }
            @keyframes scaleIn {
              from { transform: scale(0); }
              to { transform: scale(1); }
            }
            .chart-point {
              animation: scaleIn 0.5s ease-out forwards;
              transform-origin: center;
            }
          `
        }} />
        <svg 
          width="100%" 
          height={chartHeight} 
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="overflow-visible"
          style={{ maxWidth: '100%', height: 'auto' }}
        >
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="40" height="30" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 30" fill="none" stroke="rgba(107, 114, 128, 0.1)" strokeWidth="1"/>
            </pattern>
            
            {/* Gradients */}
            <linearGradient id="creditGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(147, 51, 234)" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="rgb(147, 51, 234)" stopOpacity="0.05"/>
            </linearGradient>
            
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(147, 51, 234)"/>
              <stop offset="100%" stopColor="rgb(59, 130, 246)"/>
            </linearGradient>
          </defs>
          
          {/* Grid background */}
          <rect width={chartWidth} height={chartHeight} fill="url(#grid)" />
          
          {/* Y-axis labels for credits */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
            const y = padding + (1 - ratio) * innerHeight;
            const value = Math.round(maxCredits * ratio);
            return (
              <g key={index}>
                <line 
                  x1={padding - 5} 
                  y1={y} 
                  x2={padding} 
                  y2={y} 
                  stroke="rgb(156, 163, 175)" 
                  strokeWidth="1"
                />
                <text 
                  x={padding - 10} 
                  y={y + 4} 
                  fill="rgb(156, 163, 175)" 
                  fontSize="12" 
                  textAnchor="end"
                  className="font-mono"
                >
                  {value}
                </text>
              </g>
            );
          })}
          
          {/* X-axis labels */}
          {creditPoints.map((point, index) => {
            if (index % Math.ceil(creditPoints.length / 6) === 0 || index === creditPoints.length - 1) {
              return (
                <g key={index}>
                  <line 
                    x1={point.x} 
                    y1={chartHeight - padding} 
                    x2={point.x} 
                    y2={chartHeight - padding + 5} 
                    stroke="rgb(156, 163, 175)" 
                    strokeWidth="1"
                  />
                  <text 
                    x={point.x} 
                    y={chartHeight - padding + 20} 
                    fill="rgb(156, 163, 175)" 
                    fontSize="11" 
                    textAnchor="middle"
                    className="font-mono"
                  >
                    {formatDate(point.date)}
                  </text>
                </g>
              );
            }
            return null;
          })}

          {/* Area fill for credits */}
          <path 
            d={creditAreaPath} 
            fill="url(#creditGradient)" 
            stroke="none"
          />

          {/* Credit usage line */}
          <path 
            d={creditPath} 
            fill="none" 
            stroke="url(#lineGradient)" 
            strokeWidth="3" 
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(147, 51, 234, 0.3))',
              strokeDasharray: `${creditPath.length}`,
              strokeDashoffset: `${creditPath.length}`,
              animation: 'drawLine 2s ease-in-out forwards'
            }}
          />

          {/* Input count line (dashed) */}
          <path 
            d={inputPath} 
            fill="none" 
            stroke="rgb(34, 197, 94)" 
            strokeWidth="2" 
            strokeDasharray="5,5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
            style={{
              animation: 'fadeIn 1s ease-in-out 1s forwards',
              opacity: 0
            }}
          />

          {/* Data points for credits */}
          {creditPoints.map((point, index) => (
            <g key={index}>
              <circle 
                cx={point.x} 
                cy={point.y} 
                r="6" 
                fill="rgb(147, 51, 234)" 
                stroke="white" 
                strokeWidth="2"
                className="chart-point hover:r-8 transition-all cursor-pointer"
                style={{
                  animationDelay: `${1.5 + index * 0.1}s`,
                  transform: 'scale(0)'
                }}
              />
              {/* Tooltip circle (invisible but larger for easier hovering) */}
              <circle 
                cx={point.x} 
                cy={point.y} 
                r="12" 
                fill="transparent" 
                className="cursor-pointer"
              >
                <title>{`${formatDate(point.date)}: ${point.value} credits used`}</title>
              </circle>
            </g>
          ))}

          {/* Data points for inputs */}
          {inputPoints.map((point, index) => (
            <g key={index}>
              <circle 
                cx={point.x} 
                cy={point.y} 
                r="4" 
                fill="rgb(34, 197, 94)" 
                stroke="white" 
                strokeWidth="1"
                className="chart-point hover:r-6 transition-all cursor-pointer"
                style={{
                  animationDelay: `${2 + index * 0.1}s`,
                  transform: 'scale(0)'
                }}
              />
              <circle 
                cx={point.x} 
                cy={point.y} 
                r="10" 
                fill="transparent" 
                className="cursor-pointer"
              >
                <title>{`${formatDate(point.date)}: ${point.value} thumbnails generated`}</title>
              </circle>
            </g>
          ))}

          {/* Axis lines */}
          <line 
            x1={padding} 
            y1={padding} 
            x2={padding} 
            y2={chartHeight - padding} 
            stroke="rgb(107, 114, 128)" 
            strokeWidth="2"
          />
          <line 
            x1={padding} 
            y1={chartHeight - padding} 
            x2={chartWidth - padding} 
            y2={chartHeight - padding} 
            stroke="rgb(107, 114, 128)" 
            strokeWidth="2"
          />
        </svg>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"></div>
            <span className="text-sm text-gray-300">Credits Used</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-1 bg-green-500 rounded-full opacity-70" style={{borderStyle: 'dashed', borderWidth: '1px 0'}}></div>
            <span className="text-sm text-gray-300">Thumbnails Generated</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsageChart;
