const express = require("express")
const cors = require("cors")
const multer = require("multer")
const mysql = require("mysql2")

const app = express()

app.use(cors())
app.use(express.json())

/* ---------------- MYSQL CONNECTION ---------------- */

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "printnow"
})

db.connect((err) => {
    if (err) {
        console.log(err)
    } else {
        console.log("MySQL Connected")
    }
})


/* ---------------- FILE UPLOAD ---------------- */

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname)
    }

})

const upload = multer({ storage: storage })

require("dotenv").config();
const Stripe = require("stripe");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
app.post("/create-payment", async (req, res) => {

    const { amount } = req.body;

    if (!amount || amount <= 0) {
        return res.status(400).json({ error: "Invalid amount" });
    }

    try {

        const session = await stripe.checkout.sessions.create({

            mode: "payment",

            line_items: [
                {
                    price_data: {
                        currency: "inr",
                        product_data: {
                            name: "Print Order Payment"
                        },
                        unit_amount: Math.round(amount * 100), // rupees → paise
                    },
                    quantity: 1
                }
            ],

            success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${req.headers.origin}/cancel`,
        });

        res.json({ url: session.url });

    } catch (err) {
        console.log("Stripe Error:", err);
        res.status(500).json({ error: err.message });
    }

});
/* ---------------- PLACE ORDER ---------------- */

// app.post("/order", upload.single("file"), (req, res) => {

//     const file = req.file.filename

//     const copies = req.body.copies
//     const colorMode = req.body.colorMode
//     const paperSize = req.body.paperSize
//     const location = req.body.location

//     const sql = `INSERT INTO orders 
//     (file_name,copies,color_mode,paper_size,delivery_location,order_status) 
//     VALUES (?,?,?,?,?,?)`

//     db.query(sql, [file, copies, colorMode, paperSize, location, "Pending"], (err, result) => {

//         if (err) {
//             res.send(err)
//         } else {
//             res.send("Order Placed Successfully")
//         }

//     })

// })



app.post("/verify-payment", async (req, res) => {

    const { sessionId, orderData } = req.body;

    try {

        const session = await stripe.checkout.sessions.retrieve(sessionId);

        if (session.payment_status === "paid") {

            const sql = `
        INSERT INTO orders 
        (file_name, copies, color_mode, paper_size, delivery_location, order_status)
        VALUES (?,?,?,?,?,?)
      `;

            db.query(sql, [
                orderData.fileName,
                orderData.copies,
                orderData.colorMode,
                orderData.paperSize,
                orderData.location,
                "Paid"   // 🔥 Initial status after payment
            ]);

            return res.json({ success: true });

        } else {
            return res.json({ success: false });
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }

});


/* ---------------- GET ALL ORDERS ---------------- */

app.get("/orders", (req, res) => {

    const sql = "SELECT * FROM orders"

    db.query(sql, (err, result) => {

        if (err) {
            res.send(err)
        } else {
            res.json(result)
        }

    })

})


/* ---------------- UPDATE ORDER STATUS ---------------- */

app.put("/status/:id", (req, res) => {

    const id = req.params.id
    const status = req.body.status

    // 🔥 Updated Workflow
    const allowedStatus = ["Pending", "Paid", "Printed", "Delivered"]

    if (!allowedStatus.includes(status)) {
        return res.status(400).json({ message: "Invalid Status" })
    }

    const sql = "UPDATE orders SET order_status=? WHERE order_id=?"

    db.query(sql, [status, id], (err, result) => {

        if (err) {
            return res.status(500).send(err)
        }

        res.json({ success: true })

    })

})
/* ---------------- REGISTER ---------------- */

app.post("/register", (req, res) => {

    const { name, email, password } = req.body

    const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)"

    db.query(sql, [name, email, password], (err, result) => {

        if (err) {
            return res.send(err)
        }

        res.json({ success: true, message: "User Registered Successfully" })

    })

})
/* ---------------- LOGIN ---------------- */

app.post("/login", (req, res) => {

    const { email, password } = req.body

    const sql = "SELECT * FROM users WHERE email=? AND password=?"

    db.query(sql, [email, password], (err, result) => {

        if (err) {
            return res.send(err)
        }

        if (result.length > 0) {
            res.json({ success: true, user: result[0] })
        } else {
            res.json({ success: false, message: "Invalid Email or Password" })
        }

    })

})
app.post("/admin-login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM admin WHERE email=? AND password=?";

    db.query(sql, [email, password], (err, result) => {

        if (err) {
            return res.send(err);
        }

        if (result.length > 0) {

            res.json({
                success: true,
                admin: result[0]   // send full admin data
            });

        } else {

            res.json({
                success: false,
                message: "Invalid Admin Credentials"
            });

        }

    });

});
app.get("/users", (req, res) => {

    const sql = "SELECT user_id, name, email, created_at FROM users"

    db.query(sql, (err, result) => {
        if (err) {
            return res.send(err)
        }

        res.json(result)
    })

})

app.get("/dashboard-counts", (req, res) => {

    const ordersSql = `
SELECT 
COUNT(*) as totalOrders,
SUM(CASE WHEN order_status IN ('Pending','Paid') THEN 1 ELSE 0 END) as pendingOrders,
SUM(CASE WHEN order_status='Delivered' THEN 1 ELSE 0 END) as completedOrders,
SUM(CASE WHEN DATE(created_at) = CURDATE() THEN 1 ELSE 0 END) as todayOrders
FROM orders
`;

    const usersSql = "SELECT COUNT(*) as totalUsers FROM users";

    db.query(ordersSql, (err, ordersResult) => {
        if (err) return res.send(err);

        db.query(usersSql, (err, usersResult) => {
            if (err) return res.send(err);

            res.json({
                totalOrders: ordersResult[0].totalOrders,
                pendingOrders: ordersResult[0].pendingOrders,
                completedOrders: ordersResult[0].completedOrders,
                todayOrders: ordersResult[0].todayOrders, // 🔥 ADD THIS
                totalUsers: usersResult[0].totalUsers
            });

        });

    });

});

/* ---------------- SERVER ---------------- */

app.listen(5000, () => {
    console.log("Server running on port 5000")
})