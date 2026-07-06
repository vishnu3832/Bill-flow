// Navigation + theme per role
export const NAV = {
  admin:   { name:"Admin",           color:"#7c3aed", nav:["Dashboard","Users","Subscriptions","Invoices","Payments","Reports","Settings","Audit Logs"] },
  finance: { name:"Finance Manager", color:"#2563eb", nav:["Dashboard","Invoices","Payments","Tax Reports","Budgets","Expenses"] },
  manager: { name:"Team Manager",    color:"#16a34a", nav:["Dashboard","My Teams","Subscriptions","Cost Allocation","Usage Analytics"] },
  user:    { name:"User",            color:"#2563eb", nav:["Dashboard","My Subscription","Billing History","Payment Methods","Settings"] },
};

export const revenue = [
  {m:"Jan",v:120},{m:"Feb",v:145},{m:"Mar",v:160},
  {m:"Apr",v:150},{m:"May",v:185},{m:"Jun",v:198},
];

export const pieData = [
  {name:"Enterprise",v:36},{name:"Professional",v:27},
  {name:"Growth",v:17},{name:"Starter",v:12},{name:"Free",v:8},
];

export const COLORS = ["#7c3aed","#2563eb","#16a34a","#f59e0b","#ef4444"];
