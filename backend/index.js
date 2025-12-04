import express from "express"
import connectDB from "./configs/db.js";
import authRoute from "./routes/auth.route.js";
import dotenv from "dotenv";


dotenv.config();

const app = express() ;

const PORT_NO = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/v1/auth", authRoute);
connectDB;


app.get("/", (req, res) => {
    res.send("Hello World");
});

app.listen(PORT_NO, () => {
   console.log(`Server is running on port ${PORT_NO}`);
})