import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ["#2196F3", "#90CAF9"]; // Interest - dark blue, Principal - light blue

export default function DonutChart({ principal, interest }) {
  const data = [
    { name: "Principal amount", value: principal },
    { name: "Interest amount", value: interest },
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <PieChart width={250} height={250}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
      <div style={{ marginTop: "10px" }}>
        <span style={{ color: COLORS[0], fontWeight: "bold" }}>■ Interest</span>{" "}
        <span style={{ color: COLORS[1], fontWeight: "bold", marginLeft: "10px" }}>
          ■ Principal
        </span>
      </div>
    </div>
  );
}
