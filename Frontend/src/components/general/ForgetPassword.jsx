import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect, useRef } from "react";

function ForgetPassword() {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm();

  const [isOtpSent, setIsOtpSent] = useState(false);
  const [timer, setTimer] = useState(120);
  const [showTimer, setShowTimer] = useState(false);
  const [showResendOtp, setShowResendOtp] = useState(false);
  const [formData, setFormData] = useState({
    role: "",
    email: "",
    userOtp: 0,
  });

  const timerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (timer === 0 && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setShowTimer(false);
      setShowResendOtp(true);
    }
  }, [timer]);

  useEffect(() => {
    // Cleanup timer when component unmounts
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startTimer = () => {
    setTimer(120);
    setShowTimer(true);
    setShowResendOtp(false);
    timerRef.current = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
  };

  const getOtp = async (role, email) => {
    try {
      const result = await axios.post(
        "http://localhost:3000/user/forgot-password/getOtp",
        { role, email },
        { withCredentials: true }
      );
      console.log(result);
      Swal.fire("Forget Password", "OTP Sent Sucesfully to Your Email", "success");
      setIsOtpSent(true);
      startTimer();
    } catch (error) {
      console.log(error);
    }
  };

  const verifyOtp = async (role, email, userOtp) => {
    try {
      const result = await axios.post(
        "http://localhost:3000/user/forgot-password/verifyOtp",
        { role, email, userOtp },
        { withCredentials: true }
      );
      console.log(result);
      navigate("/reset-password");
    } catch (error) {
      console.log(error);
      if (error.response.status == 404) {
        Swal.fire("Error", "Session Time Out!!!", "error");
      }
    }
  };

  const submitForm = async (data) => {
    const { role, email, userOtp } = data;
    try {
      if (!isOtpSent) {
        await getOtp(role, email);
      } else {
        await verifyOtp(role, email, userOtp);
      }
    } catch (err) {
      if (err.response.status == 404) {
        Swal.fire("Error", "Session Time Out!!!", "error");
        return;
      }
      Swal.fire(
        "Error",
        err.response?.data?.message || "Something went wrong",
        "error"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Forgot Password
        </h2>
        <form onSubmit={handleSubmit(submitForm)} className="space-y-5">
          <div>
            <label
              htmlFor="role"
              className="block text-sm font-medium text-gray-700"
            >
              Select Type of User
            </label>
            <select
              id="role"
              {...register("role", {
                required: "Please select a user role",
                onChange: (e) => {
                  setFormData((prev) => ({ ...prev, role: e.target.value }));
                },
              })}
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select User Type</option>
              <option value="user">User</option>
              <option value="owner">Owner</option>
            </select>
            {errors.role && (
              <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="hello123@gmail.com"
              {...register("email", {
                required: "Email is required!",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email address",
                },
                onChange: (e) => {
                  setFormData((prev) => ({ ...prev, email: e.target.value }));
                },
              })}
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {isOtpSent && (
            <div>
              <label
                htmlFor="userOtp"
                className="block text-sm font-medium text-gray-700"
              >
                Enter OTP
              </label>
              <input
                id="userOtp"
                type="number"
                placeholder="Enter 6-digit OTP"
                {...register("userOtp", {
                  required: "OTP is required",
                  maxLength: { value: 6, message: "OTP is only 6 digits" },
                  onChange: (e) => {
                    setFormData((prev) => ({
                      ...prev,
                      userOtp: e.target.value,
                    }));
                  },
                })}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
              {errors.userOtp && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.userOtp.message}
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? isOtpSent
                ? "Verifying..."
                : "Sending OTP..."
              : isOtpSent
              ? "Verify OTP"
              : "Get OTP"}
          </button>
        </form>
        {showTimer && (
          <>
            <p>OTP Expires in : {timer}</p>
          </>
        )}
        {showResendOtp && (
          <button
            onClick={async () => {
              const { role, email } = formData;
              setIsOtpSent(false);
              await getOtp(role, email);
            }}
            className="mt-4 text-blue-600 hover:underline"
          >
            Resend OTP
          </button>
        )}
      </div>
    </div>
  );
}

export default ForgetPassword;
