import React, { useContext } from "react";
import { useNavigate, NavLink } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";
import Swal from "sweetalert2";
import { signInWithPopup } from "firebase/auth";
import { auth } from "../../Provider/firebase.init";

const Login = () => {
  const { login, setUser, GoogleProvider } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    login(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Login Successful",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          navigate("/admindashboard");
        });
      })
      .catch((error) => {
        Swal.fire("Error", error.message, "error");
      });
  };

  const GoogleRegister = () => {
    signInWithPopup(auth, GoogleProvider)
      .then((result) => {
        const user = result.user;
        setUser(user);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Login Successful",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          navigate("/");
        });
      })
      .catch((error) => {
        Swal.fire("Error", error.message, "error");
      });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{
        backgroundImage:
          "url('https://i.ibb.co/xqTQxXys/HD-wallpaper-nature-beautiful-bangladesh-refreshing-weather.jpg')",
      }}
    >
      <div className="bg-white bg-opacity-95 shadow-2xl rounded-xl p-8 w-full max-w-md backdrop-blur-md">
        <h1 className="text-3xl font-bold text-green-700 text-center mb-2">
          Welcome to <span className="text-cyan-600">My</span> <span className="text-green-600">World</span> 
        </h1>
        <p className="text-center text-green-600 mb-6">
          Hey What's Up
        </p>
        <form className="space-y-4" onSubmit={handleLogin}>
          {/* Email Field */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-green-800">Email</span>
            </label>
            <input
              type="email"
              placeholder="Enter your Email"
              name="email"
              className="input bg-green-100 text-black input-bordered border-green-700 w-full"
              required
            />
          </div>

          {/* Password Field */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-green-800">Password</span>
            </label>
            <input
              type="password"
              placeholder="••••••"
              name="password"
              className="input bg-green-100 text-black input-bordered border-green-700 w-full"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="btn bg-green-600 hover:bg-green-700 text-white w-full"
          >
            Login
          </button>

          {/* Google Button */}
          <button
            onClick={GoogleRegister}
            type="button"
            className="btn bg-white text-black border-green-300 hover:bg-green-100 w-full flex items-center justify-center gap-2"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            Login with Google
          </button>
        </form>

        {/* Redirect */}
        <p className="text-center text-sm text-green-700 mt-4">
          Don't have an account?{" "}
          <NavLink
            to="/register"
            className="text-green-900 font-semibold hover:underline"
          >
            Register here
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
