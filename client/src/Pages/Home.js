import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Home(){

const [user,setUser] = useState(null)
const navigate = useNavigate()

useEffect(()=>{

const storedUser = sessionStorage.getItem("user")

if(storedUser){
setUser(JSON.parse(storedUser))
}

},[])

const handleLogout = () => {

sessionStorage.removeItem("user")
setUser(null)
navigate("/login")

}

return(

<div className="container mt-5 text-center">

<h1>Online Printing Service</h1>

<p>Upload documents and get prints delivered to your location.</p>

{user ? (

<>
<Link to="/upload" className="btn btn-primary me-3">
Place Print Order
</Link>

<Link to="/myorders" className="btn btn-secondary me-3">
My Orders
</Link>

<button className="btn btn-danger" onClick={handleLogout}>
Logout
</button>
</>

) : (

<Link to="/login" className="btn btn-success">
Login to Place Order
</Link>

)}

</div>

)

}

export default Home