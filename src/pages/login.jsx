import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";

export function Login() {
  const [err, setErr] = useState("");
  const [seePassword, setSeePassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/");
    }
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      email: e.target.email.value,
      password: e.target.password.value,
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/RESTAPIProj1/user",
        data,
      );
      console.log(response.data);
      alert("login successful");
      localStorage.setItem("user", JSON.stringify(response.data));
      navigate("/");
    } catch (error) {
      console.log(error);
      setErr("Invalid Email or Password.Please Enter correct data");
    }
  };

  const handleSeePassword = () => {
    setSeePassword(!seePassword);
  };
  return (
    <div className="p-3 flex justify-center  bg-orange-50  w-full">
      <div className="flex flex-col items-center bg-white p-5 w-1/3 rounded-xl gap-4">
        <h1 className="text-4xl font-semibold ">Welcome Back </h1>
        <p className="mt-1 text-2xl ">Sign in to access your account</p>

        <form
          onSubmit={handleSubmit}
          className="flex items-start mt-3 w-full flex-col "
        >
          <p className="text-md ">Email Address</p>
          <div className="w-full p-3 border-2 mt-2 focus-within:border-amber-300">
            <input
              type="text"
              name="email"
              className="outline-none w-full"
              placeholder="your.email@example.com"
              required
            />
          </div>
          <p className="text-md mt-2">Password</p>
          <div className="w-full p-3 border-2 mt-2 focus-within:border-amber-300 transition flex justify-between">
            <input
              type={seePassword ? "text" : "password"}
              name="password"
              className="outline-none w-full"
              placeholder="Enter your password"
              required
            />
            {seePassword ? (
              <FaRegEyeSlash
                className="text-xl cursor-pointer"
                onClick={handleSeePassword}
              />
            ) : (
              <IoEyeOutline
                className="text-xl cursor-pointer"
                onClick={handleSeePassword}
              />
            )}
          </div>
          <p className="text-red-400 mt-4">{err}</p>
          <div className="flex justify-between mt-3 p-3 items-center w-full">
            <div className="flex items-center gap-3">
              <input type="checkbox" className="scale-150" />
              <p>Remember me</p>
            </div>
            <a className="text-amber-400 cursor-pointer">Forgot Password?</a>
          </div>
          <button
            type="submit"
            className="p-3 w-full bg-amber-300 text-white text-xl mt-2 cursor-pointer hover:bg-amber-400"
          >
            Sign In
          </button>
        </form>

        <div className="flex items-center">
          <hr className="w-35" />
          <p className="ml-2 mr-2 text-xl">Or continue with</p>
          <hr className="w-35" />
        </div>

        <p className="">
          Don't have an account?{" "}
          <span>
            <a className="cursor-pointer text-amber-500" href="/signUp">
              {" "}
              Create an account
            </a>
          </span>
        </p>
      </div>
    </div>
  );
}
