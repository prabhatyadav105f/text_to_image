import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectdb from './config/Database.js';
import userRouter from './routes/userRoutes.js';
import imageRouter from './routes/ImageRoute.js';

const PORT = process.env.PORT || 4000;
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/user", userRouter);
app.use("/api/image",imageRouter)

// Default route
app.get('/', (req, res) => {
  res.send("api working");
});

// Start server inside async function
const startServer = async () => {
  try {
    await connectdb();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to DB:", err.message);
  }
};

startServer();
