import { useContext, useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AddressContext } from "../context/AddressContext";

export default function AddressForm() {
  const { addAddress, editData, updateAddress, setEditData } =
    useContext(AddressContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    street: "",
  });

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.street)
      return alert("All fields are required!");

    if (editData) {
      updateAddress(form);
      setEditData(null);
    } else {
      addAddress({ id: Date.now(), ...form });
    }
    navigate("/addresses");
  };

  const handleCancel = () => {
    setEditData(null);
    navigate("/addresses");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-lg bg-white shadow-md rounded-2xl p-8">
        <Link
          to="/addresses"
          className="text-gray-600 text-sm hover:underline mb-2 inline-block"
        >
          ← Back to Addresses
        </Link>

        <h2 className="text-3xl font-semibold mb-1">
          {editData ? "Edit Address" : "Add New Address"}
        </h2>
        <p className="text-gray-500 mb-6">
          Fill in the details below to save a new address
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="John Doe"
              value={form.fullName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <input
              type="text"
              name="phone"
              placeholder="+1 (555) 123-4567"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Street Address</label>
            <input
              type="text"
              name="street"
              placeholder="123 Main Street, Apt 4B"
              value={form.street}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black focus:outline-none"
            />
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 flex items-center gap-2"
            >
              💾 Save Address
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}