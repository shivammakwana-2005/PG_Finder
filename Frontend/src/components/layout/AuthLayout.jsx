import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";

function AuthLayout({ children }) {
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.authStatus);
  useEffect(() => {
    if (authStatus === false) {
        Swal.fire({
            icon: "error",
            title: "Please Login First",
            timer: 1500,
            showConfirmButton: false,
        });
        navigate("/login");
      return;
    }
  }, []);
  return <div>{children}</div>;
}

export default AuthLayout;
