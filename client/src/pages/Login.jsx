import { useState } from "react";
import { login } from "../api/api";

const inp = {display:"block",width:"100%",padding:10,margin:"8px 0",borderRadius:8,border:"1px solid #ddd",boxSizing:"border-box"};

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("admin@billflow.com");
  const [password, setPassword] = useState("admin123");
  const [err, setErr] = useState("");

  async function submit() {
    try {
      const data = await login(email, password);
      onLogin(data);
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"linear-gradient(135deg,#7c3aed,#2563eb)"}}>
      <div style={{background:"#fff",padding:40,borderRadius:16,width:340}}>
        <h1 style={{margin:0,color:"#7c3aed"}}>BillFlow</h1>
        <p style={{color:"#666"}}>Role-based billing portal</p>
        <input style={inp} value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
        <input style={inp} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
        {err && <div style={{color:"red",fontSize:13}}>{err}</div>}
        <button onClick={submit} style={{...inp,background:"#7c3aed",color:"#fff",border:"none",cursor:"pointer",fontWeight:600}}>Sign In</button>
        <div style={{fontSize:11,color:"#888",marginTop:12}}>
          admin@billflow.com / admin123<br/>
          finance@billflow.com / finance123<br/>
          manager@billflow.com / manager123<br/>
          user@billflow.com / user123
        </div>
      </div>
    </div>
  );
}