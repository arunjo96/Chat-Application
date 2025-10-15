import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectAllMessages,
  selectMessageStatus,
  selectMessageError,
} from "../features/messageSlice";
import { selectSocketConnected } from "../features/socketSlice";
import { sendMessage } from "../hooks/socketService";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

const ChatInterface = () => {
  const dispatch = useDispatch();
  const messages = useSelector(selectAllMessages);
  const messageStatus = useSelector(selectMessageStatus);
  const messageError = useSelector(selectMessageError);
  const isConnected = useSelector(selectSocketConnected);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = (text) => {
    if (!text.trim() || !isConnected) return;

    const messageData = {
      user: "user",
      text: text.trim(),
    };

    sendMessage(messageData);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-lg shadow-md overflow-hidden">
      {messageStatus === "loading" && (
        <div className="text-center py-5 text-gray-500">
          Loading messages...
        </div>
      )}

      {messageError && (
        <div className="bg-red-100 text-red-800 p-3 mx-4 my-2 rounded-md">
          {messageError}
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4">
        <MessageList messages={messages} />
        <div ref={messagesEndRef} />
      </div>

      <MessageInput onSendMessage={handleSendMessage} disabled={!isConnected} />

      {!isConnected && (
        <div className="bg-yellow-50 text-yellow-800 py-2 px-4 text-center text-sm border-t border-yellow-100">
          You are currently offline. Messages will be sent when you reconnect.
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
