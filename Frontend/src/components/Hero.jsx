import React from 'react';
import { FaPlus, FaSchool } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="text-center py-16">
        <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-green-500 p-4 rounded-full">
            <FaSchool size={40} color="white" />
            </div>
        </div>

        <h1 className="text-4xl font-bold"> School Management <span className="text-green-600"> Made Simple </span>
        </h1>

        <p className="text-gray-500 max-w-lg mx-auto mt-4">
            Effortlessly manage and discover schools with our intuitive platform. Add new institutions, browse existing ones, and keep everything organized in one place.
        </p>

        <div className="mt-6 flex justify-center space-x-4">
            <Link to="/add-school" className="bg-blue-600 text-white px-6 py-3 rounded-md flex items-center space-x-2 hover:bg-blue-700 transition">
                <FaPlus /> <span>Add New School</span>
            </Link>

            <Link to="/view-schools" className="border border-gray-300 px-6 py-3 rounded-md flex items-center space-x-2 hover:bg-gray-200 transition">
                <FaSchool /> <span>Browse Schools</span>
            </Link>
        </div>
        
    </section>
  );
};

export default Hero;
