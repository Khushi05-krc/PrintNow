import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"

function Login(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const navigate = useNavigate()

const handleLogin = async (e)=>{
e.preventDefault()

try{

const res = await axios.post("http://localhost:5000/login",{
email,
password
})

if(res.data.success){

// Save user in sessionStorage
sessionStorage.setItem("user", JSON.stringify(res.data.user))

alert("Login Successful")

// redirect to upload page
navigate("/upload")

}else{

alert(res.data.message)

}

}catch(err){
console.log(err)
}

}

return(

<div className="container mt-5" style={{maxWidth:'400px'}}>

<h3 className="text-center mb-4">Login</h3>

<form onSubmit={handleLogin}>

<div className="mb-3">
<label>Email</label>
<input
type="email"
className="form-control"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>
</div>

<div className="mb-3">
<label>Password</label>
<input
type="password"
className="form-control"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>
</div>

<button className="btn btn-primary w-100">
Login
</button>

</form>

<p className="text-center mt-3">
Don't have an account? <Link to="/register">Register</Link>
</p>

</div>

)

}

export default Login