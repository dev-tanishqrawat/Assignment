import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaSchool, FaPhone, FaEnvelope, FaCity, FaMapMarkerAlt, FaUpload } from "react-icons/fa";

const AddSchool = () => {
  const [schoolData, setSchoolData] = useState({
    name: "",
    email: "",
    contact: "",
    city: "",
    state: "",
    address: "",
    image: null
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setSchoolData({ ...schoolData, image: files[0] });
    } else {
      setSchoolData({ ...schoolData, [name]: value });
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    let existingSchools = localStorage.getItem("schools");
    existingSchools = existingSchools ? JSON.parse(existingSchools) : [];

    // Convert image to base64 if uploaded
    let imageBase64 = "";
    if (schoolData.image) {
      imageBase64 = await convertToBase64(schoolData.image);
    }

    // Create new school object
    const newSchool = { ...schoolData, image: imageBase64 };

    // Save to localStorage
    existingSchools.push(newSchool);
    localStorage.setItem("schools", JSON.stringify(existingSchools));

    alert("School added successfully!");
    resetForm();
  };

  // Convert file to base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  // Reset form
  const resetForm = () => {
    setSchoolData({
      name: "",
      email: "",
      contact: "",
      city: "",
      state: "",
      address: "",
      image: null
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      {/* Heading + Back Button */}
      <div className="relative flex items-center justify-center mb-8 max-w-4xl mx-auto">
        {/* Back Button on Left */}
        <Link
          to="/"
          className="absolute left-0 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-semibold"
        >
          ← Back to Home
        </Link>

        {/* Heading in Center */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-1">Add New School</h1>
          <p className="text-gray-500">Enter the details of the school below</p>
        </div>
      </div>

      {/* Form Card */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* School Name */}
          <InputField icon={<FaSchool />} label="School Name" name="name" value={schoolData.name} onChange={handleChange} />
          {/* Email */}
          <InputField icon={<FaEnvelope />} label="Email" name="email" value={schoolData.email} onChange={handleChange} type="email" />
          {/* Contact */}
          <InputField icon={<FaPhone />} label="Contact" name="contact" value={schoolData.contact} onChange={handleChange} />
          {/* City */}
          <InputField icon={<FaCity />} label="City" name="city" value={schoolData.city} onChange={handleChange} />
          {/* State */}
          <InputField icon={<FaMapMarkerAlt />} label="State" name="state" value={schoolData.state} onChange={handleChange} />

          {/* Image Upload */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">School Image (max 5MB)</label>
            <div className="relative">
              <input
                type="file"
                name="image"
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 pl-10"
              />
              <FaUpload className="absolute left-3 top-4 text-gray-400" />
            </div>
          </div>

          {/* Full Address */}
          <div className="flex flex-col md:col-span-2">
            <label className="font-semibold mb-1">Full Address *</label>
            <input
              type="text"
              name="address"
              value={schoolData.address}
              onChange={handleChange}
              placeholder="Enter complete address"
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2 flex justify-center mt-4">
            <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Add School
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Input Field Component
const InputField = ({ icon, label, name, value, onChange, type = "text" }) => (
  <div className="flex flex-col">
    <label className="font-semibold mb-1">{label} *</label>
    <div className="relative">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label.toLowerCase()}`}
        className="w-full border rounded-lg px-4 py-3 pl-10"
        required
      />
      <span className="absolute left-3 top-4 text-gray-400">{icon}</span>
    </div>
  </div>
);

export default AddSchool;
