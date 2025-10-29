import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { MdError, MdLogout } from "react-icons/md";
import { initializeSocket, disconnectSocket } from "./hooks/socketService";
import {
  selectSocketConnected,
  selectSocketError,
} from "./features/socketSlice";
import {
  selectIsAuthenticated,
  selectUser,
  logout,
} from "./features/authSlice";
import ChatInterface from "./components/ChatInterface";
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";

function App() {
  const dispatch = useDispatch();
  const isConnected = useSelector(selectSocketConnected);
  const socketError = useSelector(selectSocketError);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);

  useEffect(() => {
    if (isAuthenticated) {
      initializeSocket(dispatch);
    }

    return () => {
      disconnectSocket();
    };
  }, [dispatch, isAuthenticated]);

  const PrivateRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  const LogoutButton = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
      dispatch(logout());
      navigate("/login");
    };

    return (
      <button
        onClick={handleLogout}
        className="flex items-center gap-1 px-3 py-1 text-sm rounded-md bg-red-100 text-red-800 hover:bg-red-200"
      >
        <MdLogout /> Logout
      </button>
    );
  };

  const AuthLayout = () => (
    <div className="max-w-5xl mx-auto px-4 py-6 h-screen flex flex-col">
      <header className="flex justify-between items-center pb-4 mb-4 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-800">Chat Application</h1>
          {user && (
            <span className="text-sm text-gray-600">
              Welcome, <span className="font-semibold">{user.name}</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <div
            className={`px-3 py-1 text-sm rounded-full ${
              isConnected
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {isConnected ? "Connected" : "Disconnected"}
          </div>
          <LogoutButton />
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

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <AuthLayout />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
