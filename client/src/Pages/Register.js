import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Register(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const navigate = useNavigate()

const handleRegister = async (e)=>{
e.preventDefault()

try{

const res = await axios.post("http://localhost:5000/register",{
name,
email,
password
})

if(res.data.success){
alert("Registration Successful")
navigate("/login")
}

}catch(err){
console.log(err)
alert("Registration Failed")
}

}

return(

<div className="container mt-5" style={{maxWidth:"400px"}}>

<h3 className="text-center mb-4">Register</h3>

<form onSubmit={handleRegister}>

<div className="mb-3">
<label>Name</label>
<input type="text" className="form-control" onChange={(e)=>setName(e.target.value)} required />
</div>

<div className="mb-3">
<label>Email</label>
<input type="email" className="form-control" onChange={(e)=>setEmail(e.target.value)} required />
</div>

<div className="mb-3">
<label>Password</label>
<input type="password" className="form-control" onChange={(e)=>setPassword(e.target.value)} required />
</div>

<button className="btn btn-success w-100">Register</button>

</form>

</div>

)

}

export default Register