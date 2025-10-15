
  import { useEffect } from "react";
  import { useDispatch, useSelector } from "react-redux";
  import { MdError } from "react-icons/md";
  import { initializeSocket, disconnectSocket } from "./hooks/socketService";
  import {
    selectSocketConnected,
    selectSocketError,
  } from "./features/socketSlice";
  import ChatInterface from "./components/ChatInterface";

  function App() {
    const dispatch = useDispatch();
    const isConnected = useSelector(selectSocketConnected);
    const socketError = useSelector(selectSocketError);

    useEffect(() => {

      initializeSocket(dispatch);

    
      return () => {
        disconnectSocket();
      };
    }, [dispatch]);

    return (
      <div className="max-w-5xl mx-auto px-4 py-6 h-screen flex flex-col">
        <header className="flex justify-between items-center pb-4 mb-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">Chat Application</h1>
          <div
            className={`px-3 py-1 text-sm rounded-full ${
              isConnected
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {isConnected ? "Connected" : "Disconnected"}
          </div>
        </header>

        {socketError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex items-center">
            <MdError className="w-5 h-5 mr-2" />
            Connection error: {socketError}
          </div>
        )}

        <main className="flex-1 flex flex-col overflow-hidden">
          <ChatInterface />
        </main>

        <footer className="mt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Chat Application. All rights reserved.
        </footer>
      </div>
    );
  }

  export default App;
