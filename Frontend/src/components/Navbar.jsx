import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md">
        <div className="flex items-center space-x-2">
            <span className="text-lg font-bold">School Manager</span>
        </div>

        <div className="flex space-x-4">
            <Link to="/add-school" className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"> Add School
            </Link>

            <Link to="/view-schools" className="bg-blue-600 text-white px-4 py-2 rounded-md"> View Schools
            </Link>
        </div>
        
    </nav>
  );
};

export default Navbar;
