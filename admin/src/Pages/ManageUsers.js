import { useEffect, useState } from "react";
import axios from "axios";

function ManageUsers(){

const [users,setUsers] = useState([]);

useEffect(()=>{
fetchUsers();
},[]);

const fetchUsers = async ()=>{
const res = await axios.get("http://localhost:5000/users");
setUsers(res.data);
};

return(

<div className="container mt-5">

<h2>Manage Users</h2>

<table className="table table-bordered mt-3">

<thead className="table-dark">
<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Created At</th>
</tr>
</thead>

<tbody>

{users.map(user=>(
<tr key={user.user_id}>
<td>{user.user_id}</td>
<td>{user.name}</td>
<td>{user.email}</td>
<td>{user.created_at}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default ManageUsers;