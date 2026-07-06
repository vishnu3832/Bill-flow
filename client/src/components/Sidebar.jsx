export default function Sidebar({ role, onLogout }) {
  return (
    <aside style={{width:220,background:"#111827",color:"#fff",padding:20}}>
      <h2 style={{color:role.color}}>BillFlow</h2>
      <div style={{fontSize:12,color:"#9ca3af",marginBottom:20}}>{role.name}</div>
      {role.nav.map((item,i)=>(
        <div key={item} style={{
          padding:"10px 12px",borderRadius:8,marginBottom:4,
          background:i===0?role.color:"transparent",cursor:"pointer"
        }}>{item}</div>
      ))}
      <button onClick={onLogout} style={{
        marginTop:30,background:"none",border:"1px solid #374151",
        color:"#fff",padding:"8px 12px",borderRadius:8,cursor:"pointer",width:"100%"
      }}>Logout</button>
    </aside>
  );
}