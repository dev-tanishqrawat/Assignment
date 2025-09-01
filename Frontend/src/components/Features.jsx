import React from 'react';
import { FaPlusCircle, FaSearch, FaMapMarkerAlt } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaPlusCircle className="text-blue-500" size={30} />,
      title: "Easy Registration",
      description: "Add schools with a simple, validated form that ensures data accuracy."
    },
    {
      icon: <FaSearch className="text-green-500" size={30} />,
      title: "Smart Discovery",
      description: "Browse and search through schools with powerful filtering options."
    },
    {
      icon: <FaMapMarkerAlt className="text-blue-500" size={30} />,
      title: "Location Based",
      description: "Find schools by location with detailed address and contact information."
    }
  ];

  return (
    <section className="py-16 text-center">
      <h2 className="text-2xl font-bold mb-4">Everything You Need</h2>
      <p className="text-gray-500 mb-8">Powerful features to manage your school directory efficiently</p>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((feature, index) => (
          <div key={index} className="bg-white shadow-lg rounded-lg p-6">
            <div className="mb-4 flex justify-center">{feature.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-500">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
