import { useEffect } from "react"
import axios from "axios"

function Success(){

useEffect(()=>{

const query = new URLSearchParams(window.location.search)
const sessionId = query.get("session_id")

const orderData = JSON.parse(sessionStorage.getItem("orderData"))

if(sessionId && orderData){

axios.post("http://localhost:5000/verify-payment",{
sessionId,
orderData
})

}

},[])

return(
<div className="container mt-5 text-center">
<h2>🎉 Payment Successful</h2>
<p>Your Order Has Been Placed</p>
</div>
)
}

export default Success