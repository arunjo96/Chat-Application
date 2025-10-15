

import { FaRegCommentDots } from "react-icons/fa";

const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const MessageList = ({ messages }) => {
  if (!messages.length) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <div className="text-center">
          <FaRegCommentDots className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No messages yet. Start the conversation!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-4">
      {messages.map((message) => (
        <div
          key={message._id}
          className={`flex flex-col max-w-[75%] ${
            message.user === "user"
              ? "ml-auto items-end"
              : "mr-auto items-start"
          }`}
        >
          <div
            className={`px-4 py-2 rounded-2xl ${
              message.user === "user"
                ? "bg-blue-500 text-white rounded-br-none"
                : "bg-gray-200 text-gray-800 rounded-bl-none"
            }`}
          >
            <div className="break-words">{message.text}</div>
          </div>
          <div className="text-xs text-gray-500 mt-1 px-1">
            {formatTime(message.createdAt || message.time)}
          </div>
        </div>
      ))}
    </div>
  );
};


export default (MessageList);
