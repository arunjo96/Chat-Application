
import Message from "../models/message.js";

export const getMessages = async () => {
  try {
    const messages = await Message.find().sort({ createdAt: 1 }).limit(50);
    return messages;
  } catch (error) {
    console.error("Error getting messages:", error);
    throw error;
  }
};


export const saveMessage = async (data) => {
  try {
    const newMessage = new Message(data);
    const savedMessage = await newMessage.save();
    return savedMessage;
  } catch (error) {
    console.error("Error saving message:", error);
    throw error;
  }
};


export const getMessagesAPI = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: 1 }).limit(50);
    res.status(200).json({
      status: "success",
      message: "Messages fetched successfully",
      data: messages
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
};

export const saveMessageAPI = async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    const savedMessage = await newMessage.save();
    res.status(201).json({
      status: "success",
      message: "Message saved successfully",
      data: savedMessage
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
};
