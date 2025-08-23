// ✅ Debug line to confirm environment variables are loaded
// Ensure this line is only used for debugging and removed in production
// or use a proper logging mechanism with conditional logging.
console.log("JWT_SECRET:", process.env.JWT_SECRET);

import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";

import userRoutes from "./routes/user-routes.js";
import chatRoutes from "./routes/chat-routes.js";

import dotenv, { config } from "dotenv";

dotenv.config();


const app = express();

// Middlewares
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(morgan("dev")); // for development

// Routes
app.use("/api/user/", userRoutes);
app.use("/api/chat/", chatRoutes);

// Connections and Listeners
mongoose
	.connect(process.env.MONGO_URL)
	.then(() => {
		app.listen(process.env.PORT || 5000);
		console.log(
			`Server started on port http://localhost:${
				process.env.PORT || 5000
			} and Mongo DB is connected`
		);
	})
	.catch((err) => {
		console.log("Error at mongoose connection and the server starting",err.message);
	});