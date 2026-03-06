import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { login,logout } from "../../../store/authSlice.js";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm();

  
  async function loginUser(data) {
    const type = data.type;
    try {
      let result;
      if (type === "user") {
        result = await axios.post("http://localhost:3000/user/login", data, {
          withCredentials: true,
        });
      } else {
        result = await axios.post("http://localhost:3000/owner/login", data, {
          withCredentials: true,
        });
      }

      console.log(result);

      if (result.status === 200) {
        // remove old login data from store
        dispatch(logout());
        console.log(result);
        const { id, email, type } = result.data.data;
        dispatch(login({ id, email, type }));
        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: "Redirecting...",
          timer: 1000,
          showConfirmButton: false,
        }).then(() => {
          if(type==="user")  navigate("/allListings");
          if(type==="owner") navigate("/myListings");
        });
      }
    } catch (error) {
      console.error(error);

      if (error.status === 404) {
        Swal.fire({
          icon: "error",
          title: "Bad Request",
          text: error.response.data.message,
        });
      } else if (error.status === 401) {
        setError("password", {
          type: "manual",
          message: error.response.data.message,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Something went wrong",
          text: "Please try again later!",
        });
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Welcome Back!!
        </h2>
        <form onSubmit={handleSubmit(loginUser)} className="space-y-4">
          <div>
            <label
              htmlFor="type"
              className="block text-sm font-medium text-gray-700"
            >
              Select Type Of User
            </label>
            <select
              id="type"
              {...register("type", { required: "Please select a user type" })}
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-400 focus:border-blue-400"
            >
              <option value="">Select User Type</option>
              <option value="user">User</option>
              <option value="owner">Owner</option>
            </select>
            {errors.type && (
              <p className="text-red-500 text-sm">{errors.type.message}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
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
              })}
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-400 focus:border-blue-400"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Hello@123"
              {...register("password", {
                required: "Password is required!",
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[a-zA-Z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must be at least 8 characters with uppercase, number, and symbol.",
                },
              })}
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-400 focus:border-blue-400"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>
          <br />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Log In"}
          </button>
          <Link to="/forget-password">forget password??</Link>
        </form>
      </div>
    </div>
  );
}

export default Login;
