import { Link, useNavigate } from "react-router-dom";

function AdminHeader() {

const navigate = useNavigate();

const logout = () => {
sessionStorage.removeItem("admin");
navigate("/login");
};

return (
<nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
<div className="container-fluid">

<Link className="navbar-brand fw-bold" to="/dashboard">
🖨 PrintNow Admin
</Link>

<div className="d-flex">

<Link className="btn btn-outline-light me-2" to="/dashboard">
Dashboard
</Link>

<Link className="btn btn-outline-info me-2" to="/orders">
Orders
</Link>

<Link className="btn btn-outline-warning me-2" to="/users">
Users
</Link>

<button className="btn btn-danger" onClick={logout}>
Logout
</button>

</div>

</div>
</nav>
);
}

export default AdminHeader;