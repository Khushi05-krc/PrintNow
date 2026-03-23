import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function MyOrders(){

const [orders,setOrders] = useState([])
const navigate = useNavigate()

useEffect(()=>{

// check login session
const user = sessionStorage.getItem("user")

if(!user){
alert("Please Login First")
navigate("/login")
return
}

// fetch orders
axios.get("http://localhost:5000/orders")
.then((res)=>{
setOrders(res.data)
})
.catch((err)=>{
console.log(err)
})

},[navigate])

return(

<div className="container mt-5">

<h2>My Orders</h2>

<table className="table table-bordered">

<thead className="table-dark">
<tr>
<th>ID</th>
<th>File</th>
<th>Copies</th>
<th>Status</th>
</tr>
</thead>

<tbody>

{
orders.map((order)=>(
<tr key={order.order_id}>
<td>{order.order_id}</td>
<td>{order.file_name}</td>
<td>{order.copies}</td>
<td>
<span className="badge bg-warning">
{order.order_status}
</span>
</td>
</tr>
))
}

</tbody>

</table>

</div>

)

}

export default MyOrders