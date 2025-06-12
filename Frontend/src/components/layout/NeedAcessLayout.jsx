import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";


function NeedAcessLayout({children}) {
      const navigate = useNavigate();
      const type = useSelector((state) => state.auth.type);
      console.log(type);
      useEffect(() => {
        if (type !== "owner") {
            Swal.fire({
                icon: "error",
                title: "Acess Denied",
                timer: 1500,
                showConfirmButton: false,
            });
            navigate("/allListings");
            return;
        }
      }, []);
    return (
        <>{children}</>
    )
}

export default NeedAcessLayout
