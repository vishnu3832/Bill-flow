export default function KpiCard({ label, value, color }) {
  return (
    <div style={{background:"#fff",padding:20,borderRadius:12,boxShadow:"0 1px 3px rgba(0,0,0,.1)"}}>
      <div style={{color:"#6b7280",fontSize:13}}>{label}</div>
      <div style={{fontSize:26,fontWeight:700,color}}>{value}</div>
    </div>
  );
}
