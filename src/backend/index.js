const express = require("express");
const connectDB = require("./config/db")
const cors = require("cors"); // <-- Add 

const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const app = express();
connectDB();

app.use(cors({
  origin: 'http://localhost:4200', // allow Angular dev server
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));
app.use(express.json(({ limit: '10mb' })));
app.use(express.urlencoded({ limit: '10mb', extended: true }));


app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);


app.listen(5000,()=> console.log("Server running on port 5000"));