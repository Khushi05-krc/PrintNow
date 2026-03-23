import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard(){

const [data,setData] = useState({
  totalOrders:0,
  pendingOrders:0,
  completedOrders:0,
  todayOrders:0,
  totalUsers:0
});

useEffect(() => {
  fetchData();

  const interval = setInterval(() => {
    fetchData();
  }, 5000);

  return () => clearInterval(interval);
}, []);

const fetchData = async ()=>{
  try{
    const res = await axios.get("http://localhost:5000/dashboard-counts");
    setData(res.data);
  }catch(err){
    console.log(err);
  }
};

return(

<div className="container mt-5">

{/* 🔥 Header with Date */}
<div className="d-flex justify-content-between align-items-center mb-4">
  <h2 className="fw-bold">📊 Admin Dashboard</h2>
  <h6 className="text-muted">
    📅 {new Date().toLocaleDateString()}
  </h6>
</div>

<div className="row g-4">

{/* Total Orders */}
<div className="col-md-3">
  <div className="card text-white bg-primary shadow">
    <div className="card-body text-center">
      <h6>Total Orders</h6>
      <h3>{data.totalOrders}</h3>
    </div>
  </div>
</div>

{/* Pending Orders */}
<div className="col-md-3">
  <div className="card text-dark bg-warning shadow">
    <div className="card-body text-center">
      <h6>Pending Orders</h6>
      <h3>{data.pendingOrders}</h3>
    </div>
  </div>
</div>

{/* Completed Orders */}
<div className="col-md-3">
  <div className="card text-white bg-success shadow">
    <div className="card-body text-center">
      <h6>Completed Orders</h6>
      <h3>{data.completedOrders}</h3>
    </div>
  </div>
</div>

{/* Today's Orders 🔥 NEW */}
<div className="col-md-3">
  <div className="card text-white bg-info shadow">
    <div className="card-body text-center">
      <h6>Today's Orders</h6>
      <h3>{data.todayOrders}</h3>
    </div>
  </div>
</div>

{/* Total Users */}
<div className="col-md-3">
  <div className="card text-white bg-dark shadow">
    <div className="card-body text-center">
      <h6>Total Users</h6>
      <h3>{data.totalUsers}</h3>
    </div>
  </div>
</div>

</div>

</div>

);

}

export default Dashboard;