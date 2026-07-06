import { useEffect, useState } from "react";
import { getDashboard } from "../api/api";
import { NAV } from "../config/roles";
import Sidebar from "../components/Sidebar";
import KpiCard from "../components/KpiCard";
import { RevenueChart, DistributionChart } from "../components/Charts";

export default function Dashboard({ session, onLogout }) {
  const [data, setData] = useState(null);
  const role = NAV[session.role];

  useEffect(() => {
    getDashboard(session.token).then(setData).catch(console.error);
  }, [session.token]);

  if (!data) return <div style={{padding:40}}>Loading…</div>;

  return (
    <div style={{display:"flex",minHeight:"100vh",fontFamily:"system-ui"}}>
      <Sidebar role={role} onLogout={onLogout} />
      <main style={{flex:1,background:"#f9fafb",padding:30}}>
        <h1 style={{marginTop:0}}>{role.name} Dashboard</h1>
        <div style={{color:"#6b7280",marginBottom:20}}>{session.email}</div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>
          {data.kpis.map(([label,val])=>(
            <KpiCard key={label} label={label} value={val} color={role.color} />
          ))}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginTop:24}}>
          <RevenueChart color={role.color} />
          <DistributionChart />
        </div>
      </main>
    </div>
  );
}