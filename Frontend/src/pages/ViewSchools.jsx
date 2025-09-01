import React, { useEffect, useState } from "react";
import {FaSearch,FaPhone,FaEnvelope,FaMapMarkerAlt,FaEdit,FaTrash,FaArrowLeft,} from "react-icons/fa";
import { Link } from "react-router-dom";

const ViewSchools = () => {
    const [schools, setSchools] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [editingIndex, setEditingIndex] = useState(null);
    const [editData, setEditData] = useState({
        name: "",
        email: "",
        contact: "",
        city: "",
        state: "",
        address: "",
        image: "",
    });

    /** Load schools from localStorage on mount */
    useEffect(() => {
        const storedSchools = JSON.parse(localStorage.getItem("schools")) || [];
        setSchools(storedSchools);
    }, []);

    /** Delete school */
    const handleDelete = (index) => {
        if (window.confirm("Are you sure you want to delete this school?")) {
        const updatedSchools = schools.filter((_, i) => i !== index);
        setSchools(updatedSchools);
        localStorage.setItem("schools", JSON.stringify(updatedSchools));
        }
    };

  /** Enable edit mode */
    const handleEdit = (index) => {
        setEditingIndex(index);
        setEditData(schools[index]);
    };

  /** Handle edit input changes */
    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditData({ ...editData, [name]: value });
    };

  /** Save edited school */
    const handleSaveEdit = () => {
        const updatedSchools = [...schools];
        updatedSchools[editingIndex] = editData;
        setSchools(updatedSchools);
        localStorage.setItem("schools", JSON.stringify(updatedSchools));
        setEditingIndex(null);
        alert("School updated successfully!");
    };

  /** Filter schools by search term */
    const filteredSchools = schools.filter(
        (school) =>
            school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            school.state.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">

        {/* Header */}
        <header className="max-w-6xl mx-auto flex items-center justify-center mb-6 relative">

        {/* Back Button */}
        <Link
            to="/" className="absolute left-0 flex items-center text-blue-600 hover:text-blue-800 font-semibold">
            <FaArrowLeft className="mr-2" /> Back to Home
        </Link>

        {/* Center Heading */}
            <h1 className="text-3xl md:text-4xl font-bold text-center">
            Discover Schools
            </h1>
        </header>

        <p className="text-center text-gray-500 mb-6">
            Find the perfect school for your needs
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-4 px-2">
            <div className="relative">
                <input type="text" placeholder="Search schools by name, city, or state..." className="w-full border rounded-lg px-4 py-3 pl-10 focus:ring-2 focus:ring-blue-500" value={searchTerm}        onChange={(e) => setSearchTerm(e.target.value)} />

                <FaSearch className="absolute left-3 top-4 text-gray-400" />
        </div>

            <p className="text-gray-500 mt-2 text-center text-sm md:text-base">
                Showing {filteredSchools.length}{" "}
                {filteredSchools.length === 1 ? "school" : "schools"}
            </p>
        </div>

        {/* Add School Button - Centered */}
        <div className="flex justify-center mb-8">
            <Link to="/add-school" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition" > + Add School
            </Link>
        </div>

        {/* Schools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {filteredSchools.length > 0 ? (
          filteredSchools.map((school, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
            >
            {/* School Image */}
                {school.image ? (
                <img
                  src={school.image}
                  alt={school.name}
                  className="h-40 w-full object-cover"
                />
                ) : ( <div className="h-40 w-full bg-gray-200 flex items-center justify-center text-gray-400">
                    No Image
                </div>
                )}

                {/* School Details */}
                <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2">{school.name}</h3>
                    <p className="text-gray-600 flex items-center mb-1">
                        <FaMapMarkerAlt className="mr-2 text-green-500" />{" "}
                        {school.address}
                    </p>

                    <p className="text-gray-600 flex items-center mb-1">
                        <FaPhone className="mr-2 text-green-500" /> {school.contact}
                    </p>

                    <p className="text-gray-600 flex items-center">
                        <FaEnvelope className="mr-2 text-green-500" /> {school.email}
                    </p>

                {/* Buttons */}
                    <div className="flex justify-between mt-4">
                    <button
                    className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 flex items-center"
                    onClick={() => handleEdit(index)}>

                    <FaEdit className="mr-2" /> Edit
                    </button>
                    
                    <button
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 flex items-center"
                    onClick={() => handleDelete(index)}>
                    <FaTrash className="mr-2" /> Delete
                    </button>
                    </div>
                </div>
            </div>
          ))
        ) : (
            <p className="col-span-3 text-center text-gray-500">
            No schools found
            </p>
        )}
      </div>

      {/* Edit Modal */}
      {editingIndex !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 px-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-lg">
            <h2 className="text-xl font-semibold mb-4">Edit School</h2>
            {["name", "email", "contact", "city", "state", "address"].map(
              (field, i) => (
                <input
                  key={i}
                  type="text"
                  name={field}
                  value={editData[field]}
                  onChange={handleEditChange}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  className="w-full border px-3 py-2 rounded mb-3"
                />
              )
            )}

            {/* Buttons */}
            <div className="flex justify-end space-x-3 mt-4">
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                onClick={() => setEditingIndex(null)}
              >
                Cancel
              </button>
              <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                onClick={handleSaveEdit}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewSchools;
