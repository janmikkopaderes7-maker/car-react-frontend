import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../../components/ui/primarybutton';

// 🔥 Ferrari Cars
const carFeatures = [
  {
    model: 'Ferrari SF90 Stradale',
    image: 'https://i.pinimg.com/1200x/66/39/2c/66392c0c543be75ace6e222b18528d1a.jpg',
    description: 'Hybrid supercar with extreme performance and striking design.',
    price: 'P255,000',
  },
  {
    model: 'Ferrari 812 Superfast',
    image: 'https://i.pinimg.com/1200x/0e/4d/ab/0e4dabce64c56c459f17fa80f3e4e0db.jpg',
    description: 'Massive V12 power delivering unmatched acceleration.',
    price: 'P250,000',
  },
  {
    model: 'Ferrari Roma',
    image: 'https://i.pinimg.com/1200x/79/f5/e6/79f5e65f0fb2dcc1e386af5e516399c8.jpg',
    description: 'Elegant style with a modern approach to Italian luxury.',
    price: 'P300,000',
  },
  {
    model: 'Ferrari 458 Italia',
    image: 'https://i.pinimg.com/1200x/79/f5/e6/79f5e65f0fb2dcc1e386af5e516399c8.jpg',
    description: 'Iconic and powerful, built with pure racing passion.',
    price: 'P350,000',
  },
  {
    model: 'Ferrari 599 GTO',
    image: 'https://i.pinimg.com/736x/60/ce/9b/60ce9be9473b994785c16ad820eb6f94.jpg',
    description: 'A rare masterpiece engineered for track dominance.',
    price: 'P500,000',
  },
  {
    model: 'Ferrari F8 Tributo',
    image: 'https://i.pinimg.com/736x/4c/45/68/4c456823ab7a2df3fefa1ba7d47323c3.jpg',
    description: 'Aerodynamic excellence crafted for ultimate precision.',
    price: 'P550,000',
  },
];

// 🔥 Ferrari Themed Card Component
const CarListingCard = ({ car, onOrderClick }) => (
  <div
    className="group bg-gradient-to-br from-black via-red-950 to-black rounded-2xl 
    border border-red-800/40 shadow-lg hover:shadow-red-600/30 
    overflow-hidden transform hover:-translate-y-2 hover:scale-[1.02] 
    transition-all duration-700 ease-out animate-fadeInUp"
  >
    <div className="overflow-hidden relative">
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-56 object-cover transform group-hover:scale-110 
        transition-transform duration-700 opacity-90 group-hover:opacity-100"
      />
      
      {/* Ferrari red overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-red-900/20 to-transparent 
      group-hover:from-black/40 transition-all duration-700"></div>
    </div>

    <div className="p-6 text-white space-y-3">
      <h3 className="text-xl font-semibold tracking-wide bg-gradient-to-r from-red-400 to-yellow-400 
      bg-clip-text text-transparent drop-shadow-md">
        {car.model}
      </h3>

      <p className="text-sm text-gray-300 leading-relaxed group-hover:text-gray-100 transition-colors duration-500">
        {car.description}
      </p>

      <div className="flex justify-between items-center pt-3 border-t border-red-700/30">
        <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-red-500 
        bg-clip-text text-transparent">
          {car.price}
        </span>
        <PrimaryButton text="Order" onClick={() => onOrderClick(car.model)} type="primary" />
      </div>
    </div>
  </div>
);

const ListingPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 3;
  const navigate = useNavigate();

  const handleOrder = (model) => {
    navigate(`/order?model=${encodeURIComponent(model)}`);
  };

  const filteredCars = carFeatures.filter((car) =>
    car.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-red-950 to-black py-16 px-6 
    lg:px-20 xl:px-32 text-white relative overflow-hidden">

      {/* Red glowing Ferrari background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,0,0,0.25),transparent_70%)] animate-pulseSlow"></div>

      {/* Title */}
      <div className="text-center mb-12 relative z-10 animate-fadeIn">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-red-500 via-yellow-400 to-red-700 
        bg-clip-text text-transparent drop-shadow-2xl tracking-wide">
          Ferrari Collection
        </h1>
        <p className="text-gray-300 mt-3 text-base">Explore our iconic Italian supercars</p>

        <div className="mt-4 w-32 h-[2px] mx-auto bg-gradient-to-r from-yellow-400 to-red-500 
        rounded-full animate-glowLine"></div>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto mb-12 relative z-10 animate-fadeInUp">
        <div className="relative">
          <input
            type="text"
            placeholder="Search Ferrari model..."
            className="w-full px-4 py-3 bg-black/70 backdrop-blur-md border border-red-700/40 
            rounded-xl text-white text-sm focus:ring-2 focus:ring-red-600/50 
            focus:border-red-600 placeholder-gray-500 outline-none transition duration-300"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />

          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-2.5 text-gray-400 hover:text-red-400 text-lg transition-colors"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Cars */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
        {currentCars.length > 0 ? (
          currentCars.map((car, index) => (
            <CarListingCard key={index} car={car} onOrderClick={handleOrder} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 animate-fadeIn">
            No Ferrari model found matching “{searchTerm}”.
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-12 space-x-3 animate-fadeInUp">
          {[...Array(totalPages).keys()].map((number) => (
            <PrimaryButton
              key={number + 1}
              text={number + 1}
              onClick={() => paginate(number + 1)}
              type={currentPage === number + 1 ? 'primary' : 'outline'}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingPage;
