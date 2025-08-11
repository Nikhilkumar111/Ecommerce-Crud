import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import connectDB from './config/db.js';
import Product from './models/product.model.js';
import mongoose from 'mongoose';

import productRoutes from './routes/product.route.js';
import userRoutes from './routes/user.route.js'
dotenv.config(); // This must run BEFORE you import connectDB
const app = express();
app.use(express.json());

const PORT=process.env.PORT || 5000;
// console.log(process.env.MONGO_URI); 
//MIDDLEWARE 
app.use("/api/products", productRoutes);
app.use("/api/users",userRoutes);



if (process.env.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "/frontend/dist")));
	app.get("*", (req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
	});
}



app.listen(PORT, () => {
  connectDB();
    console.log("Server is started at http://localhost:5000");
});