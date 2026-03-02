const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

dotenv.config(); 
connectDB();     

const app = express();
app.use(express.json()); 

// Routes
app.use("/api/roles", require("./src/routes/roleRoutes"));
app.use("/api/users", require("./src/routes/userRoutes"));

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));