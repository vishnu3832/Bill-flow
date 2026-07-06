// Role-specific dashboard data
module.exports = {
  admin: {
    kpis: [["Total Revenue","$2.4M"],["MRR","$198K"],["Active Subs","1,847"],["Churn","2.3%"]],
  },
  finance: {
    kpis: [["Total Invoices","1,248"],["Pending","$342K"],["Tax Collected","$1.1M"],["Budget Used","78%"]],
  },
  manager: {
    kpis: [["Monthly Spend","$48,750"],["Active Subs","27"],["Team Members","126"],["Utilization","78%"]],
  },
  user: {
    kpis: [["Current Plan","Pro"],["Next Charge","$49"],["Projects","8/10"],["Storage","32/50GB"]],
  },
};