import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Create = () => {

  const [value, setValues] = useState({
    empId: "",
    name: "",
    email: "",
    phone: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();


  const validate = () => {
    if (!/^EMP-\d+$/.test(value.empId)) {
      setError("Emp ID format should be EMP-1, EMP-2...");
      return false;
    }
    if (value.name.length < 3) {
      setError("Name must be at least 3 characters");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(value.email)) {
      setError("Invalid email format");
      return false;
    }
    if (!/^\d{10}$/.test(value.phone)) {
      setError("Phone must be 10 digits");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {

      const res = await axios.get("http://localhost:9001/students");
      const exists = res.data.some(
        d =>
          d.empId === value.empId ||
          d.email === value.email ||
          d.phone === value.phone
      );

      if (exists) {
        setError("Emp ID / Email / Phone already exists");
        setLoading(false);
        return;
      }

      await axios.post("http://localhost:9001/students", value);
      navigate("/");
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white shadow-2xl rounded-3xl p-8">

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          Add New Employee
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

       
          <input
            placeholder="Emp ID (EMP-1)"
            className="border px-3 py-2 rounded-xl w-full"
            value={value.empId}
            onChange={(e) => setValues({ ...value, empId: e.target.value })}
          />

          <input
            placeholder="Full Name"
            className="border px-3 py-2 rounded-xl w-full"
            value={value.name}
            onChange={(e) => setValues({ ...value, name: e.target.value })}
          />

          <input
            placeholder="Email"
            type="email"
            className="border px-3 py-2 rounded-xl w-full"
            value={value.email}
            onChange={(e) => setValues({ ...value, email: e.target.value })}
          />

          <input
            placeholder="Phone (10 digits)"
            className="border px-3 py-2 rounded-xl w-full"
            value={value.phone}
            onChange={(e) => setValues({ ...value, phone: e.target.value })}
          />

          <div className="flex justify-between pt-4">
            <button
              disabled={loading}
              className={`px-6 py-2 rounded-xl text-white ${
                loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading ? "Saving..." : "Submit"}
            </button>

            <Link
              to="/"
              className="bg-gray-500 text-white px-6 py-2 rounded-xl"
            >
              Back
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Create;
