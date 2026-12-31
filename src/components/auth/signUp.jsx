import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import axios from "../../api/axios.jsx";
import { AuthLayout } from "./AuthLayout.jsx";
import { PasswordInput } from "./PasswordInput.jsx";

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=])[A-Za-z\d!@#$%^&*()\-_+=]{8,}$/;

export const SignUp = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const navigate = useNavigate();

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [clip, setClip] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,cca2",
        );
        const data = await response.json();
        if (cancelled) return;
        const sorted = data.sort((a, b) =>
          a.name.common.localeCompare(b.name.common),
        );
        setCountries(sorted);
        setSelectedCountry(
          sorted.find((c) => c.cca2 === "NG") || sorted[0] || null,
        );
      } catch (err) {
        console.error("Failed to load countries:", err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleCountryChange = (code) => {
    setSelectedCountry(countries.find((c) => c.cca2 === code) || null);
  };

  const passwordValid =
    formData.password.length === 0 || PASSWORD_REGEX.test(formData.password);
  const confirmValid =
    formData.confirmPassword.length === 0 ||
    formData.password === formData.confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !PASSWORD_REGEX.test(formData.password) ||
      formData.password !== formData.confirmPassword
    ) {
      enableStatus(
        "Password problem",
        "Your passwords don't meet the requirements or don't match.",
        "bg-red-600",
      );
      return;
    }

    setClip(true);
    try {
      await axios.post("/auth/register-user", formData);
      setClip(false);
      enableStatus(
        "Registration Successful",
        "Please check your email to confirm your account.",
        "bg-green-600",
      );
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setClip(false);
      enableStatus(
        "Oops!",
        error.response?.data?.responseMessage ||
          "Something went wrong. Please try again.",
        "bg-red-600",
      );
    }
  };

  return (
    <AuthLayout
      title="Create an Account"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-green-500 hover:underline">
            Log in here
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="first-name" className="text-sm font-medium text-neutral-800">
              First Name
            </label>
            <input
              id="first-name"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
              autoComplete="given-name"
              placeholder="John"
              required
              className="w-full text-black text-base rounded-lg border border-gray-300 bg-white px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="last-name" className="text-sm font-medium text-neutral-800">
              Last Name
            </label>
            <input
              id="last-name"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
              autoComplete="family-name"
              placeholder="Doe"
              required
              className="w-full text-black text-base rounded-lg border border-gray-300 bg-white px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="tel" className="text-sm font-medium text-neutral-800">
            Phone Number
          </label>
          <div className="flex items-center gap-2 border border-gray-300 rounded-lg bg-white px-3 py-2.5 focus-within:ring-2 focus-within:ring-green-500">
            {selectedCountry?.flags?.svg && (
              <img
                src={selectedCountry.flags.svg}
                alt={selectedCountry.name.common}
                className="w-6 h-4 object-cover shrink-0"
              />
            )}
            <select
              value={selectedCountry ? selectedCountry.cca2 : ""}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="shrink-0 text-sm bg-transparent focus:outline-none max-w-[7rem]"
              aria-label="Country"
            >
              {countries.map((country) => (
                <option key={country.cca2} value={country.cca2}>
                  {country.name.common}
                </option>
              ))}
            </select>
            <input
              id="tel"
              name="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleChange}
              autoComplete="tel"
              placeholder="080xxxxxxxx"
              required
              className="flex-1 min-w-0 bg-transparent text-black focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium text-neutral-800">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            placeholder="john.doe@example.com"
            required
            className="w-full text-black text-base rounded-lg border border-gray-300 bg-white px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="new-password"
          placeholder="••••••••"
          error={
            !passwordValid
              ? "Must have 8+ characters with upper, lower, number, and one of !@#$%^&*()_+="
              : undefined
          }
        />

        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          autoComplete="new-password"
          placeholder="••••••••"
          error={!confirmValid ? "Passwords don't match" : undefined}
        />

        <button
          type="submit"
          disabled={clip}
          className="h-11 flex justify-center items-center bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          {clip ? <ClipLoader color="#FFFFFF" loading size={20} /> : "Sign Up"}
        </button>
      </form>
    </AuthLayout>
  );
};
