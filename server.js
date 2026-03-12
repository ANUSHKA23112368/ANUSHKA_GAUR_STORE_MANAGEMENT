const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes import
const productRoutes = require("./routes/productRoutes");

// MongoDB connect
mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// use routes
app.use("/api", productRoutes);

// test route
app.get("/", (req,res)=>{
    res.send("Server working");
});

// port
const PORT = process.env.PORT || 7000;

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});