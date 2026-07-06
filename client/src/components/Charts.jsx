import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
import { revenue, pieData, COLORS } from "../config/roles";

const card = {background:"#fff",padding:20,borderRadius:12,boxShadow:"0 1px 3px rgba(0,0,0,.1)"};

export function RevenueChart({ color }) {
  return (
    <div style={card}>
      <h3>Revenue Over Time</h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={revenue}>
          <XAxis dataKey="m"/><YAxis/><Tooltip/>
          <Line dataKey="v" stroke={color} strokeWidth={3}/>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DistributionChart() {
  return (
    <div style={card}>
      <h3>Distribution</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={pieData} dataKey="v" nameKey="name" outerRadius={80}>
            {pieData.map((e,i)=><Cell key={i} fill={COLORS[i]}/>)}
          </Pie>
          <Tooltip/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}