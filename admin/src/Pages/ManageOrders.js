import { useEffect, useState } from "react";
import axios from "axios";

function ManageOrders(){

const [orders,setOrders] = useState([]);
const [activeTab,setActiveTab] = useState("Paid");
const [selectedDate,setSelectedDate] = useState("");

useEffect(()=>{
  fetchOrders();
},[]);

const fetchOrders = async ()=>{
  const res = await axios.get("http://localhost:5000/orders");
  setOrders(res.data);
};

const updateStatus = async (id,status)=>{
  await axios.put(`http://localhost:5000/status/${id}`,{ status });
  fetchOrders();
};

// 🔥 Next Status Logic
const getNextStatus = (currentStatus) => {
  if(currentStatus === "Paid") return "Printed";
  if(currentStatus === "Printed") return "Delivered";
  return null;
};

// 🔥 Filter by status + date
const filteredOrders = orders.filter(order => {

  const matchStatus = order.order_status === activeTab;

  const matchDate = selectedDate
    ? new Date(order.created_at).toISOString().split("T")[0] === selectedDate
    : true;

  return matchStatus && matchDate;
});

return(

<div className="container mt-5">

<h2 className="mb-3">Manage Orders</h2>

{/* 🔥 Date Filter */}
<div className="mb-3">
  <input 
    type="date" 
    className="form-control w-25"
    value={selectedDate}
    onChange={(e)=>setSelectedDate(e.target.value)}
  />
</div>

{/* 🔥 Tabs */}
<div className="mb-3">

<button 
className={`btn me-2 ${activeTab==="Paid"?"btn-primary":"btn-outline-primary"}`}
onClick={()=>setActiveTab("Paid")}
>
Paid
</button>

<button 
className={`btn me-2 ${activeTab==="Printed"?"btn-warning":"btn-outline-warning"}`}
onClick={()=>setActiveTab("Printed")}
>
Printed
</button>

<button 
className={`btn ${activeTab==="Delivered"?"btn-success":"btn-outline-success"}`}
onClick={()=>setActiveTab("Delivered")}
>
Delivered
</button>

</div>

<table className="table table-bordered">

<thead>
<tr>
<th>ID</th>
<th>File</th>
<th>Date</th> {/* 🔥 NEW */}
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{filteredOrders.length === 0 ? (
<tr>
<td colSpan="5" className="text-center">No Orders Found</td>
</tr>
) : (

filteredOrders.map(order=>(

<tr key={order.order_id}>

<td>{order.order_id}</td>
<td>{order.file_name}</td>

{/* 🔥 Show Date */}
<td>
{new Date(order.created_at).toLocaleString()}
</td>

<td>
<span className="badge bg-dark">
{order.order_status}
</span>
</td>

<td>

{getNextStatus(order.order_status) && (

<button 
className="btn btn-sm btn-success"
onClick={()=>updateStatus(
order.order_id,
getNextStatus(order.order_status)
)}
>
Mark as {getNextStatus(order.order_status)}
</button>

)}

</td>

</tr>

))

)}

</tbody>

</table>

</div>

);
}

export default ManageOrders;