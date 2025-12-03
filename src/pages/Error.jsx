import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Error = () => {
  const navigate = useNavigate();

  const handlenavigate = () => {
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center flex-col h-screen">
      <h1 className="text-[110px]">404 Not Found</h1>
      <p className="message text-[16px]">
        Your visited page not found. You may go home page.
      </p>
      <button onClick={handlenavigate} className="btn btn-error mt-10">
        Back to home
      </button>
    </div>
  );
};

export default Error;
