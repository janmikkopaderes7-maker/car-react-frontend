// src/pages/user/order.jsx (Ferrari Red–Black–Gold Theme)

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PrimaryButton from '../../components/ui/primarybutton';

// Ferrari Models
const AVAILABLE_CARS = [
  'Ferrari SF90 Stradale',
  'Ferrari 812 Superfast',
  'Ferrari Roma',
  'Ferrari 458 Italia',
  'Ferrari 599 GTO',
  'Ferrari F8 Tributo',
];

const OrderPage = () => {
  const [searchParams] = useSearchParams();
  const modelFromUrl = searchParams.get('model');

  const [formData, setFormData] = useState({
    carModel: modelFromUrl || '',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'cash',
  });

  useEffect(() => {
    if (modelFromUrl) {
      setFormData((prev) => ({ ...prev, carModel: modelFromUrl }));
    }
  }, [modelFromUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order for ${formData.carModel || 'a vehicle'} placed! We will contact you soon.`);
    console.log('Order Submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-black py-16 px-6 lg:px-20 xl:px-32 text-white">

      {/* Title */}
      <h1 className="text-5xl font-extrabold text-center mb-12 
        bg-gradient-to-r from-red-500 via-yellow-400 to-red-700 
        bg-clip-text text-transparent drop-shadow-2xl">
        Ferrari Order Form
      </h1>

      <div className="max-w-3xl mx-auto bg-gradient-to-br from-black via-red-950 to-black 
        p-10 md:p-14 rounded-3xl border border-red-800/40 
        shadow-[0_0_40px_-10px_rgba(255,0,0,0.5)]">

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Car Model */}
          <div>
            <label htmlFor="carModel" className="block text-lg font-semibold text-red-400 mb-2">
              Select Ferrari Model
            </label>
            <select
              id="carModel"
              name="carModel"
              value={formData.carModel}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-black border border-red-700/40 text-white 
                focus:ring-2 focus:ring-red-600/60 focus:border-red-500 transition-all duration-300"
            >
              <option value="" disabled>-- Choose a Ferrari --</option>
              {AVAILABLE_CARS.map((car) => (
                <option key={car} value={car} className="bg-black">{car}</option>
              ))}
            </select>

            {modelFromUrl && (
              <p className="text-sm text-red-400 mt-2 italic">
                Pre-selected from the Ferrari Listings.
              </p>
            )}
          </div>

          {/* User Details */}
          <h2 className="text-2xl font-bold text-red-400 pt-4 border-t border-red-700/40">
            Your Details
          </h2>

          <div>
            <label htmlFor="fullName" className="block text-lg font-semibold text-red-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-black border border-red-700/40 
                text-white focus:ring-2 focus:ring-red-600/60 focus:border-red-500"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-lg font-semibold text-red-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-black border border-red-700/40 
                  text-white focus:ring-2 focus:ring-red-600/60 focus:border-red-500"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-lg font-semibold text-red-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-black border border-red-700/40 
                  text-white focus:ring-2 focus:ring-red-600/60 focus:border-red-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="address" className="block text-lg font-semibold text-red-300 mb-2">
              Delivery Address
            </label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-black border border-red-700/40 
                text-white focus:ring-2 focus:ring-red-600/60 focus:border-red-500"
            ></textarea>
          </div>

          {/* Payment Method */}
          <div>
            <span className="block text-lg font-semibold text-red-300 mb-2">Payment Method</span>
            <div className="flex space-x-6 mt-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={formData.paymentMethod === 'cash'}
                  onChange={handleChange}
                  className="h-5 w-5 text-red-500 border-red-600 focus:ring-red-600"
                />
                <span className="text-gray-300">Cash on Delivery</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === 'card'}
                  onChange={handleChange}
                  className="h-5 w-5 text-red-500 border-red-600 focus:ring-red-600"
                />
                <span className="text-gray-300">Credit/Debit Card</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-6 text-center">
            <PrimaryButton text="Confirm Order" type="primary" />
          </div>

        </form>
      </div>
    </div>
  );
};

export default OrderPage;
