import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';
import Navbar from '../../components/ui/navbar';
import PrimaryButton from '../../components/ui/primarybutton';

// 🔹 Ferrari Cars (Design only changed)
const carFeatures = [
  {
    model: 'Ferrari Rosso Red',
    image: 'https://i.pinimg.com/1200x/2e/86/a7/2e86a777847e8d4b3a21600f3c52c54c.jpg',
    description: 'Iconic Ferrari styling with unmatched Italian performance.',
    price: 'P255,000',
  },
  {
    model: 'Ferrari Nero Black',
    image: 'https://i.pinimg.com/1200x/32/f6/e3/32f6e3aa4fca5bf0fdad9127a387d6a6.jpg',
    description: 'A bold grand tourer combining power and elegance.',
    price: 'P250,000',
  },
  {
    model: 'Ferrari Grigio Grey',
    image: 'https://i.pinimg.com/736x/4c/45/68/4c456823ab7a2df3fefa1ba7d47323c3.jpg',
    description: 'A modern masterpiece with smooth curves and stunning detail.',
    price: 'P300,000',
  },
  {
    model: 'Ferrari Bianco White',
    image: 'https://i.pinimg.com/474x/79/f5/e6/79f5e65f0fb2dcc1e386af5e516399c8.jpg',
    description: 'Race-inspired engineering built for precision handling.',
    price: 'P350,000',
  },
  {
    model: 'Ferrari GTO Black Edition',
    image: 'https://i.pinimg.com/736x/60/ce/9b/60ce9be9473b994785c16ad820eb6f94.jpg',
    description: 'A legendary Ferrari tuned for track-grade performance.',
    price: 'P500,000',
  },
  {
    model: 'Ferrari Verde Green',
    image: 'https://i.pinimg.com/736x/4c/45/68/4c456823ab7a2df3fefa1ba7d47323c3.jpg',
    description: 'Distinctive color with world-class aerodynamics.',
    price: 'P550,000',
  },
];

const AVAILABLE_CARS = carFeatures.map((c) => c.model);

const LandingPage = () => {
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [formData, setFormData] = useState({
    carModel: '',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'cash',
  });

  const handleExplore = () => navigate('/listing');
  const handleOrder = () => navigate('/order');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order for ${formData.carModel || 'a vehicle'} placed! We will contact you soon.`);
    setIsModalOpen(false);
    setFormData({
      carModel: '',
      fullName: '',
      email: '',
      phone: '',
      address: '',
      paymentMethod: 'cash',
    });
  };

  const handleOrderFromPanel = (model) => {
    setIsPanelOpen(false);
    navigate(`/order?model=${encodeURIComponent(model)}`);
  };

  // Ferrari-themed features list
  const features = [
    { icon: '🏎️', title: 'Racing Performance', description: 'Ferrari engineering built for speed, aerodynamics, and power.' },
    { icon: '🛡️', title: 'Elite Safety Tech', description: 'Advanced protection systems used in high-performance driving.' },
    { icon: '🔥', title: 'Iconic Design', description: 'A heritage of beauty, craftsmanship, and signature Ferrari styling.' },
  ];

  return (
    <>
      <Navbar handleOrder={handleOrder} />

      {/* HERO */}
      <section
        className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center 
                   px-6 py-24 md:py-20 lg:px-20 xl:px-32 text-white text-center md:text-left 
                   overflow-hidden transition-all duration-700 ease-out pb-32 md:pb-0"
        style={{
          backgroundImage: `
            linear-gradient(to bottom right, rgba(0,0,0,0.7), rgba(60,0,0,0.7)),
            url('https://wallpaperaccess.com/full/850376.jpg')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="w-full md:w-3/4 lg:w-2/3 z-10 space-y-6 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-2xl">
            Drive the Legend:{' '}
            <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent animate-pulse">
              Ferrari
            </span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed opacity-90">
            Experience world-class craftsmanship and legendary Italian engineering.
          </p>
          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
            <PrimaryButton text="Explore Ferrari →" onClick={handleExplore} />
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 bg-red-700 hover:bg-red-600 rounded-xl font-semibold transition-all shadow-md"
            >
              Open Modal
            </button>
            <button
              onClick={() => setIsPanelOpen(true)}
              className="px-6 py-3 bg-yellow-600 hover:bg-yellow-500 rounded-xl font-semibold transition-all shadow-md text-black"
            >
              Open Side Panel
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="w-full min-h-screen py-24 bg-gradient-to-b from-black via-red-900 to-black text-white flex items-center">
        <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32 py-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
              Why Choose Ferrari
            </h3>
            <p className="text-gray-400 text-base md:text-lg">
              Unmatched performance, luxury, and motorsport heritage.
            </p>
          </div>

          <div className="grid w-full md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                onClick={handleExplore}
                className="group bg-gradient-to-b from-red-900/40 to-black 
                           rounded-2xl p-8 border border-red-800 hover:border-yellow-400 
                           transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL – ORDER FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-black rounded-2xl p-8 max-w-2xl w-11/12 border border-red-800 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-red-400">Place Your Ferrari Order</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-400 text-2xl font-bold">
                ×
              </button>
            </div>

            {/* Form unchanged, only colors updated */}
            <form onSubmit={handleSubmit} className="space-y-6 text-white">
              <div>
                <label className="block text-lg font-semibold text-red-300 mb-2">Select Ferrari Model</label>
                <select
                  name="carModel"
                  value={formData.carModel}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-black border border-red-800 text-white focus:ring-2 focus:ring-red-600"
                >
                  <option value="">-- Choose a Ferrari --</option>
                  {AVAILABLE_CARS.map((car) => (
                    <option key={car} value={car}>
                      {car}
                    </option>
                  ))}
                </select>
              </div>

              {/* Inputs (same functionality, Ferrari colors) */}
              <div>
                <label className="block text-lg font-semibold text-red-300 mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-black border border-red-800 text-white"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-lg font-semibold text-red-300 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-xl bg-black border border-red-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-red-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-xl bg-black border border-red-800 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-lg font-semibold text-red-300 mb-2">Delivery Address</label>
                <textarea
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-black border border-red-800 text-white"
                ></textarea>
              </div>

              <div>
                <span className="block text-lg font-semibold text-red-300 mb-2">Payment Method</span>
                <div className="flex space-x-6 mt-2">
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="paymentMethod" value="cash" checked={formData.paymentMethod === 'cash'} onChange={handleChange} />
                    <span>Cash</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleChange} />
                    <span>Card</span>
                  </label>
                </div>
              </div>

              <div className="pt-6 text-center">
                <PrimaryButton text="Confirm Order" type="primary" />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SIDE PANEL */}
      {isPanelOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex md:justify-end justify-center items-end md:items-stretch animate-fadeIn"
          onClick={() => setIsPanelOpen(false)}
        >
          <div
            className="bg-black md:w-[450px] w-full md:h-full h-[70%] rounded-t-2xl md:rounded-none p-6 border-t md:border-l border-red-700 shadow-xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6 sticky top-0 bg-black z-10 py-2">
              <h3 className="text-xl font-bold text-red-400">Available Ferrari Models</h3>
              <button onClick={() => setIsPanelOpen(false)} className="text-gray-400 hover:text-red-400 text-2xl font-bold">
                ×
              </button>
            </div>

            <div className="space-y-6">
              {carFeatures.map((car, index) => (
                <div
                  key={index}
                  className="bg-black rounded-xl p-4 border border-red-800 hover:border-yellow-400 transition-all duration-300"
                >
                  <img src={car.image} alt={car.model} className="w-full h-40 object-cover rounded-lg mb-3" />
                  <h4 className="text-lg font-semibold text-red-300">{car.model}</h4>
                  <p className="text-gray-400 text-sm mt-1">{car.description}</p>

                  <div className="flex justify-between items-center mt-3">
                    <span className="text-lg font-bold text-red-400">{car.price}</span>
                    <PrimaryButton text="Order" onClick={() => handleOrderFromPanel(car.model)} />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default LandingPage;
