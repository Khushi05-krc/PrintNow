import { Link } from "react-router-dom";

function Header(){

return(

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">

<div className="container">

<Link className="navbar-brand" to="/">PrintNow</Link>

<div>

<ul className="navbar-nav ms-auto flex-row gap-3">

<li className="nav-item">
<Link className="nav-link" to="/">Home</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/upload">Upload</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/orders">My Orders</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/login">Login</Link>
</li>

</ul>

</div>

</div>

</nav>

)

}

export default Header
