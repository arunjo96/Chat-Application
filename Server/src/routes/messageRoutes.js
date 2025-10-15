import { Router } from "express";
import { getMessagesAPI, saveMessageAPI } from "../controller/messageController.js";



const messageRouter = Router();

messageRouter.get("/", getMessagesAPI);
messageRouter.post("/", saveMessageAPI);

export default messageRouter;   