import React, { useState } from "react";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "Please accept Terms & Conditions";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      console.log("Signup Data:", formData);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      alert("Account Created Successfully!");

      // ✅ YAHAN ADD KIYA HAI (IMPORTANT LINE)
      const user = {
        fullName: formData.fullName,
        email: formData.email,
        username: formData.username,
        password: formData.password,
      };

      localStorage.setItem("user", JSON.stringify(user));

      setFormData({
        fullName: "",
        email: "",
        username: "",
        password: "",
        agreeTerms: false,
      });

      setErrors({});
    } catch (error) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6 md:p-8">

        <h1 className="text-3xl font-bold text-center text-slate-800 mb-6">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Full Name */}
          <input name="fullName" placeholder="Full Name"
            value={formData.fullName} onChange={handleChange} />

          {/* Email */}
          <input name="email" placeholder="Email"
            value={formData.email} onChange={handleChange} />

          {/* Username */}
          <input name="username" placeholder="Username"
            value={formData.username} onChange={handleChange} />

          {/* Password */}
          <input name="password" type={showPassword ? "text" : "password"}
            value={formData.password} onChange={handleChange} />

          {/* Button */}
          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

      </div>
    </div>
  );
};

export default SignUp;