import 'dotenv/config';
import express from "express";
import cors from "cors";
import http from "http";
import connectDB from './src/config/Db.js';
import configureSocket from './src/config/socket.js';
import errorHandler from './src/middleware/errorHandler.js';
import messageRouter from './src/routes/messageRoutes.js';
import authRouter from './src/routes/authRoutes.js';

connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));


const server = http.createServer(app);

const io = configureSocket(server);


app.use("/api/auth", authRouter);
app.use("/api/messages", messageRouter);



app.use(errorHandler);
const PORT = process.env.PORT || 6000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



