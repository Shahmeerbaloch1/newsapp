import expres from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import routes from "./routes/user.routes.js";
import connectDB from "./config/dbconnection.js";
import categoryRoutes from "./routes/category.route.js";
import newsRoutes from "./routes/new.route.js";
let app = expres();
let port = process.env.PORT || 5000;

app.use(expres.json({ limit: "50mb" }));
app.use(expres.urlencoded({ limit: "50mb", extended: true }));

const allowedOrigin = process.env.FRONTEND_URL ? process.env.FRONTEND_URL.trim() : "";

app.use(cors({
    origin: allowedOrigin,
    credentials: true
}));

app.use(cookieParser());
app.use("/api/auth", routes);
app.use("/api/category", categoryRoutes);
app.use("/api/news", newsRoutes);

connectDB();

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Allowed Origin: ${allowedOrigin}`);
});
