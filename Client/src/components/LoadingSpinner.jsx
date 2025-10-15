// src/components/LoadingSpinner.jsx
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const LoadingSpinner = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 text-gray-500">
      <AiOutlineLoading3Quarters className="animate-spin h-6 w-6 mb-2" />
      <p>{text}</p>
    </div>
  );
};

export default LoadingSpinner;
