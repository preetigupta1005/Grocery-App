import { useState } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const { setShowUserLogin, axios, setUser, navigate } = useAppContext();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let { data } = await axios.post(
        `/api/user/${isLogin ? "login" : "register"}`,
        formData
      );
      if (data.success) {
        setUser(data.user);
        navigate("/");
        setShowUserLogin(false);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg p-6 md:p-8 w-full max-w-[400px] relative"
      >
        <button
          type="button"
          onClick={() => setShowUserLogin(false)}
          className="absolute top-4 right-4"
        >
          <img src={assets.cross_icon} alt="close" className="w-5" />
        </button>
        <h1 className="text-2xl font-semibold mb-6 text-gray-800">
          {isLogin ? "Login" : "Sign Up"}
        </h1>
        {!isLogin && (
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Full Name"
            className="border border-gray-300 rounded-md px-4 py-2.5 w-full mb-4 outline-none focus:border-indigo-500"
            required
          />
        )}
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Email"
          className="border border-gray-300 rounded-md px-4 py-2.5 w-full mb-4 outline-none focus:border-indigo-500"
          required
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Password"
          className="border border-gray-300 rounded-md px-4 py-2.5 w-full mb-6 outline-none focus:border-indigo-500"
          required
        />
        <button
          type="submit"
          className="w-full py-2.5 rounded-md bg-indigo-600 text-white mb-4 hover:bg-indigo-700"
        >
          {isLogin ? "Login" : "Create Account"}
        </button>
        {isLogin ? (
          <p>
            Don't have an account?{" "}
            <span
              onClick={() => setIsLogin(false)}
              className="text-indigo-600 cursor-pointer font-medium"
            >
              Sign Up
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span
              onClick={() => setIsLogin(true)}
              className="text-indigo-600 cursor-pointer font-medium"
            >
              Login
            </span>
          </p>
        )}
      </form>
    </div>
  );
};
export default Auth;