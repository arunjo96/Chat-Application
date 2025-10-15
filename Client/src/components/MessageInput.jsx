
import { useState } from "react";
import { IoSend } from "react-icons/io5";

const MessageInput = ({ onSendMessage, disabled }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message);
      setMessage("");
    }
  };

  return (
    <form
      className="flex p-3 bg-white border-t border-gray-200"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        className={`flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
          disabled ? "bg-gray-100 text-gray-500" : "bg-white"
        }`}
        placeholder={disabled ? "Reconnecting..." : "Type a message..."}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        disabled={disabled}
      />
      <button
        type="submit"
        className={`ml-2 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          disabled || !message.trim()
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-500"
        }`}
        disabled={disabled || !message.trim()}
      >
        <IoSend className="w-5 h-5" />
      </button>
    </form>
  );
};

export default MessageInput;
