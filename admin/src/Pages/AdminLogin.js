import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();


// 🔥 If admin already logged in → go to dashboard
useEffect(() => {
const admin = sessionStorage.getItem("admin");
if (admin) {
navigate("/dashboard");
}
}, [navigate]);


const handleLogin = async (e) => {
e.preventDefault();

try {

const res = await axios.post("http://localhost:5000/admin-login", {
email,
password
});

if (res.data.success) {

sessionStorage.setItem("admin", JSON.stringify(res.data.admin));

// redirect to dashboard
navigate("/dashboard");

} else {
alert(res.data.message);
}

} catch (err) {
console.log(err);
alert("Server Error");
}

};


return (
<div className="container mt-5">

<div className="card shadow p-4 mx-auto" style={{maxWidth:"400px"}}>

<h3 className="text-center mb-4 fw-bold">
🔐 Admin Login
</h3>

<form onSubmit={handleLogin}>

<div className="mb-3">
<label className="form-label">Email</label>
<input
type="email"
className="form-control"
placeholder="Enter admin email"
onChange={(e)=>setEmail(e.target.value)}
required
/>
</div>

<div className="mb-3">
<label className="form-label">Password</label>
<input
type="password"
className="form-control"
placeholder="Enter password"
onChange={(e)=>setPassword(e.target.value)}
required
/>
</div>

<button className="btn btn-dark w-100">
Login
</button>

</form>

</div>

</div>
);
}

export default AdminLogin;