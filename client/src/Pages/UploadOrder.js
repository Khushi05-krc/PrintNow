import { useState, useEffect } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { PDFDocument } from "pdf-lib"

function UploadOrder(){

const [file,setFile] = useState(null)
const [colorMode,setColorMode] = useState("Black & White")
const [paperSize,setPaperSize] = useState("A4")
const [location,setLocation] = useState("")
const [pageCount,setPageCount] = useState(0)

const DELIVERY_CHARGE = 50

const navigate = useNavigate()

// 🔐 Login Check
useEffect(()=>{
const user = sessionStorage.getItem("user")
if(!user){
alert("Please Login First")
navigate("/login")
}
},[navigate])

// 📄 Get PDF Page Count
const handleFileChange = async (e) => {
const selectedFile = e.target.files[0]
setFile(selectedFile)

if(selectedFile){
const arrayBuffer = await selectedFile.arrayBuffer()
const pdfDoc = await PDFDocument.load(arrayBuffer)
setPageCount(pdfDoc.getPageCount())
}
}

// 💰 Calculate Price
const calculatePrice = () => {
const rate = colorMode === "Color" ? 10 : 5
return (pageCount * rate) + DELIVERY_CHARGE
}

// 💳 Payment
const handleSubmit = async (e)=>{
e.preventDefault()

if(!file){
alert("Please upload PDF")
return
}

const totalAmount = calculatePrice()

try{

// 🔥 Save order data temporarily
sessionStorage.setItem("orderData", JSON.stringify({
fileName: file.name,
copies: 1,
colorMode,
paperSize,
location
}))

// 🔥 Create Stripe Session
const res = await axios.post("http://localhost:5000/create-payment",{
amount: totalAmount
})

if(res.data.url){
window.location.href = res.data.url
}

}catch(err){
console.log(err)
alert("Payment Error")
}

}

return(

<div className="container mt-5">

<h2 className="mb-4 fw-bold">🖨 Upload Print Order</h2>

<form className="row g-3" onSubmit={handleSubmit}>

<div className="col-md-6">
<label className="form-label">Upload PDF</label>
<input 
type="file"
accept="application/pdf"
className="form-control"
required
onChange={handleFileChange}
/>
</div>

<div className="col-md-3">
<label>Color Mode</label>
<select 
className="form-select"
onChange={(e)=>setColorMode(e.target.value)}
>
<option>Black & White</option>
<option>Color</option>
</select>
</div>

<div className="col-md-3">
<label>Paper Size</label>
<select 
className="form-select"
onChange={(e)=>setPaperSize(e.target.value)}
>
<option>A4</option>
<option>A3</option>
</select>
</div>

<div className="col-md-9">
<label>Delivery Location</label>
<input 
className="form-control"
required
onChange={(e)=>setLocation(e.target.value)}
/>
</div>

{/* 💰 Show Price */}
<div className="col-12">
<h5 className="text-end">
Pages: {pageCount} | Delivery: ₹50 | 
Total: ₹ {calculatePrice()}
</h5>
</div>

<div className="col-12">
<button className="btn btn-success w-100">
Pay & Place Order
</button>
</div>

</form>

</div>

)

}

export default UploadOrder