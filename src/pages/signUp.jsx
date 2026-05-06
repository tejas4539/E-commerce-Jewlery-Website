import axios from "axios";
import React, { useState } from "react";
import { FaRegEyeSlash } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [seePassword, setSeePassword] = useState(false);
  const [checked, setChecked] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const handleSeePassword = () => {
    setSeePassword(!seePassword);
  };

  const handleChecked = () => {
    setChecked(!checked);
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!checked) {
      setErr("Please check the Terms of Service and Privacy Policy");
      return;
    }

    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
      phone: e.target.phone.value,
    };

    if (data.password.length < 8) {
      setErr("Password must be at least 8 characters");
      return;
    }
    try {
      const resp = await axios.post(
        "http://localhost:8080/RESTAPIProj1/user/add",
        data,
      );
      console.log(resp.data);
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Invalid data");
      setErr(err.response?.data?.message || "something went wrong");
    }
  };
  return (
    <div className="p-3 flex justify-center  bg-orange-50  w-full">
      <div className="flex flex-col items-center bg-white p-5 w-1/3 rounded-xl gap-4">
        <h2 className="text-4xl font-mono font-bold">Create Account</h2>
        <p className="text-xl">Join LUXE and start your journey with us</p>

        <form
          className="flex items-start mt-3 w-full flex-col"
          onSubmit={handleAddUser}
        >
          <p className="text-md">User Name</p>
          <div className="w-full p-3 border-2 mt-2 focus-within:border-amber-300">
            <input
              type="text"
              name="name"
              className="outline-none w-full "
              placeholder="abc"
              required
            />
          </div>
          <p className="text-md">Email</p>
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
          <p>Phone</p>
          <div className="w-full p-3 border-2 mt-2 focus-within:border-amber-300">
            <input
              className="outline-none w-full "
              type="number"
              name="phone"
              placeholder="Enter your phone number"
              required
            />
          </div>
          <p className="text-red-400 mt-2">{err}</p>
          <div className="flex items-center  gap-4 p-2 mt-2 ">
            <input
              type="checkbox"
              className="scale-150"
              value={checked}
              onChange={handleChecked}
            />
            <p>
              I agree to the{" "}
              <a className="text-amber-300 hover:text-amber-500 cursor-pointer hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a className="text-amber-300 hover:text-amber-500 cursor-pointer hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
          <button
            type="submit"
            className="p-3 w-full bg-amber-300 text-white text-xl mt-4 cursor-pointer hover:bg-amber-400"
          >
            Sign In
          </button>
        </form>

        <p className="text-xl text-center">
          Already have an account?{" "}
          <span className="text-amber-400 hover:text-amber-500 cursor-pointer hover:underline">
            <a>Sign in</a>
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
