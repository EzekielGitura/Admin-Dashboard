import { ResponsiveLine } from "@nivo/line";
import { useTheme } from "@mui/material";
import { tokens } from "../theme";
import { lineRevenueData } from "../data/sprintCareData";
import ChartTooltip from "./ChartTooltip";

const LineChart = ({
  data = lineRevenueData,
  isDashboard = false,
  legendPlacement = "right",
  xLegend = "month",
  yLegend = "revenue",
}) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveLine
      data={data}
      theme={{
        axis: {
          domain: {
            line: {
              stroke: colors.grey[100],
            },
          },
          legend: {
            text: {
              fill: colors.grey[100],
            },
          },
          ticks: {
            line: {
              stroke: colors.grey[100],
              strokeWidth: 1,
            },
            text: {
              fill: colors.grey[100],
            },
          },
        },
        legends: {
          text: {
            fill: colors.grey[100],
          },
        },
        tooltip: {
          container: {
            color: colors.primary[500],
          },
        },
      }}
      colors={isDashboard ? { datum: "color" } : { scheme: "nivo" }} // added
      margin={{
        top: 50,
        right: legendPlacement === "bottom" ? 40 : 110,
        bottom: legendPlacement === "bottom" ? 82 : 50,
        left: legendPlacement === "bottom" ? 96 : 72,
      }}
      xScale={{ type: "point" }}
      yScale={{
        type: "linear",
        min: "auto",
        max: "auto",
        stacked: true,
        reverse: false,
      }}
      yFormat=" >-.2f"
      curve="catmullRom"
      axisTop={null}
      axisRight={null}
      axisBottom={{
        orient: "bottom",
        tickSize: 0,
        tickPadding: 5,
        tickRotation: 0,
        legend: isDashboard ? undefined : xLegend,
        legendOffset: 36,
        legendPosition: "middle",
      }}
      axisLeft={{
        orient: "left",
        tickValues: 5, // added
        tickSize: 3,
        tickPadding: 5,
        tickRotation: 0,
        legend: isDashboard ? undefined : yLegend,
        legendOffset: legendPlacement === "bottom" ? -74 : -52,
        legendPosition: "middle",
      }}
      enableGridX={false}
      enableGridY={false}
      pointSize={8}
      pointColor={{ theme: "background" }}
      pointBorderWidth={2}
      pointBorderColor={{ from: "serieColor" }}
      pointLabelYOffset={-12}
      useMesh={true}
      tooltip={({ point }) => (
        <ChartTooltip
          color={point.serieColor || point.color}
          title={point.serieId}
          subtitle={`${xLegend}: ${point.data.xFormatted || point.data.x}`}
          value={point.data.y}
        />
      )}
      legends={[
        {
          anchor: legendPlacement === "bottom" ? "bottom" : "bottom-right",
          direction: legendPlacement === "bottom" ? "row" : "column",
          justify: false,
          translateX: legendPlacement === "bottom" ? 0 : 100,
          translateY: legendPlacement === "bottom" ? 62 : 0,
          itemsSpacing: legendPlacement === "bottom" ? 14 : 0,
          itemDirection: "left-to-right",
          itemWidth: legendPlacement === "bottom" ? 110 : 80,
          itemHeight: 20,
          itemOpacity: 0.75,
          symbolSize: 12,
          symbolShape: "circle",
          symbolBorderColor: "rgba(0, 0, 0, .5)",
          effects: [
            {
              on: "hover",
              style: {
                itemBackground: "rgba(0, 0, 0, .03)",
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
    />
  );
};

export default LineChart;
