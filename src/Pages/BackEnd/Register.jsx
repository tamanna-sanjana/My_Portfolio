import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router"; 
import { AuthContext } from "../../Provider/AuthContext";
import Swal from "sweetalert2";
import { signInWithPopup, updateProfile, GoogleAuthProvider } from "firebase/auth"; 
import { auth } from "../../Provider/firebase.init";

const Register = () => {
  const { register, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const image = form.image.value;
    const email = form.email.value;
    const password = form.password.value;

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const isLongEnough = password.length >= 6;

    if (!hasUppercase || !hasLowercase || !isLongEnough) {
      Swal.fire({
        icon: "error",
        title: "Invalid Password",
        text:
          "Password must contain at least:\n" +
          "- One uppercase letter\n" +
          "- One lowercase letter\n" +
          "- Minimum 6 characters",
      });
      return;
    }

    register(email, password)
      .then((result) => {
        const user = result.user;
        return updateProfile(user, {
          displayName: name,
          photoURL: image,
        }).then(() => {
          setUser({ ...user, displayName: name, photoURL: image });
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Registration Successful",
            showConfirmButton: false,
            timer: 1500,
          }).then(() => {
            navigate("/admindashboard");
          });
        });
      })
      .catch((error) => {
        Swal.fire("Error", error.message, "error");
      });
  };

  const handleGoogleRegister = async () => {
    try {
      const provider = new GoogleAuthProvider(); // ✅ new instance
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const name = user.displayName || "No Name";
      const photoURL = user.photoURL || "";

      await updateProfile(user, { displayName: name, photoURL });
      setUser(user);

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Registration Done",
        showConfirmButton: false,
        timer: 1500,
      });

      navigate("/");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.message || "Something went wrong!",
      });
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{
        backgroundImage:
          "url('https://i.ibb.co/0pzCNkRG/771bf05d276ca49e47bcbe6dda568920.jpg')",
      }}
    >
      <div className="bg-white bg-opacity-90 shadow-2xl rounded-xl p-8 w-full max-w-md backdrop-blur-md">
        <h1 className="text-3xl font-bold text-green-700 text-center mb-2">
          Welcome to My Website
        </h1>
        <p className="text-center text-green-600 mb-6">
          You can Do Whatever you want
        </p>
        <form className="space-y-4" onSubmit={handleRegister}>
          {/* Name */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-green-800">Name</span>
            </label>
            <input
              type="text"
              placeholder="Enter your Name"
              name="name"
              className="input bg-green-100 text-black input-bordered border-green-700 w-full"
              required
            />
          </div>

          {/* Image */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-green-800">Image</span>
            </label>
            <input
              type="text"
              placeholder="Enter your image URL"
              name="image"
              className="input bg-green-100 text-black input-bordered border-green-700 w-full"
              required
            />
          </div>

          {/* Email */}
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

          {/* Password */}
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

          {/* Submit */}
          <button
            type="submit"
            className="btn bg-green-600 hover:bg-green-700 text-white w-full"
          >
            Register
          </button>

          {/* Google Auth */}
          <button
            type="button"
            onClick={handleGoogleRegister}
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
            Register with Google
          </button>
        </form>

        <p className="text-center text-sm text-green-700 mt-4">
          Already have an account?{" "}
          <NavLink
            to="/login"
            className="text-green-900 font-semibold hover:underline"
          >
            Login here
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Register;
