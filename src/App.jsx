import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Package, Warehouse, Truck, MapPin, Clock, Shield, ChevronDown } from 'lucide-react';

const AmourFreights = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({
    Name: '',
    Company: '',
    Email: '',
    Phone: '',
    Origin: '',
    Destination: '',
    CargoType: '',
    Weight: '',
    Message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Glam+OG&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
      setActiveSection(id);
    }
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.phone && formData.origin && formData.destination && formData.cargoType) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({
          name: '', company: '', email: '', phone: '',
          origin: '', destination: '', cargoType: '', weight: '', message: ''
        });
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: "'Glam OG', serif" }}>
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md border-b border-neutral-800' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-white">AMOUR</span>
              <span className="text-neutral-400 ml-2">FREIGHTS</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {['HOME', 'SERVICES', 'ABOUT', 'QUOTE'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-sm uppercase tracking-wider transition-colors ${
                    activeSection === item ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('quote')}
                className="px-6 py-2 bg-white text-black text-sm uppercase tracking-wider font-semibold hover:bg-neutral-200 transition-all"
              >
                GET QUOTE
              </button>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black border-t border-neutral-800">
            <div className="px-6 py-4 space-y-4">
              {['home', 'services', 'about', 'quote'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left text-sm uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900 via-black to-black opacity-90"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.02\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          backgroundSize: '30px 30px'
        }}></div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="mb-8 inline-block">
            <div className="h-px w-16 bg-white mb-6 mx-auto"></div>
            <p className="text-neutral-400 text-sm uppercase tracking-widest">Premium Logistics Solutions</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Precision in Every Mile.<br/>
            <span className="text-neutral-400">Trust in Every Delivery.</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional freight transportation and logistics coordination for businesses that demand excellence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('quote')}
              className="px-8 py-4 bg-white text-black text-sm uppercase tracking-wider font-semibold hover:bg-neutral-200 transition-all flex items-center"
            >
              Request Quote <ChevronRight className="ml-2" size={18} />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="px-8 py-4 border border-white text-white text-sm uppercase tracking-wider font-semibold hover:bg-white hover:text-black transition-all"
            >
              Our Services
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-neutral-500" size={32} />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-b from-black to-neutral-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-neutral-500 text-sm uppercase tracking-widest mb-4">What We Offer</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Current Services</h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Phase 1 operations focused on reliable, professional freight transportation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                icon: <Truck size={40} />,
                title: 'Point-to-Point Transportation',
                description: 'Reliable freight movement from origin to destination with professional handling and care.'
              },
              {
                icon: <MapPin size={40} />,
                title: 'Goods Collection & Delivery',
                description: 'Coordinated pickup and delivery services ensuring your cargo arrives on time, every time.'
              },
              {
                icon: <Shield size={40} />,
                title: 'Logistics Management',
                description: 'Comprehensive logistics coordination for small and medium-sized businesses.'
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-neutral-900/50 border border-neutral-800 p-8 hover:border-neutral-700 transition-all group">
                <div className="text-neutral-400 mb-6 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Expansion Services */}
          <div className="border-t border-neutral-800 pt-16">
            <div className="text-center mb-12">
              <p className="text-neutral-500 text-sm uppercase tracking-widest mb-4">Future Growth</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Expansion Services</h2>
              <p className="text-neutral-400">Building the future of integrated logistics solutions</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-neutral-900/30 border border-neutral-800/50 p-8">
                <div className="flex items-start justify-between mb-4">
                  <Warehouse size={36} className="text-neutral-500" />
                  <span className="text-xs uppercase tracking-wider text-neutral-600 bg-neutral-800 px-3 py-1">Phase 2</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Storage & Goods Management</h3>
                <ul className="space-y-3 text-neutral-400">
                  <li className="flex items-start">
                    <ChevronRight size={20} className="mr-2 mt-1 flex-shrink-0 text-neutral-600" />
                    <span>Temporary storage facilities</span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight size={20} className="mr-2 mt-1 flex-shrink-0 text-neutral-600" />
                    <span>Inventory holding and movement coordination</span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight size={20} className="mr-2 mt-1 flex-shrink-0 text-neutral-600" />
                    <span>Flexible daily, weekly, or monthly storage options</span>
                  </li>
                </ul>
              </div>

              <div className="bg-neutral-900/30 border border-neutral-800/50 p-8">
                <div className="flex items-start justify-between mb-4">
                  <Package size={36} className="text-neutral-500" />
                  <span className="text-xs uppercase tracking-wider text-neutral-600 bg-neutral-800 px-3 py-1">Phase 3</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Fleet & Equipment Rental</h3>
                <ul className="space-y-3 text-neutral-400">
                  <li className="flex items-start">
                    <ChevronRight size={20} className="mr-2 mt-1 flex-shrink-0 text-neutral-600" />
                    <span>Truck and equipment rental services</span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight size={20} className="mr-2 mt-1 flex-shrink-0 text-neutral-600" />
                    <span>Fleet leasing solutions for businesses</span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight size={20} className="mr-2 mt-1 flex-shrink-0 text-neutral-600" />
                    <span>Flexible rental terms and logistics support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-neutral-500 text-sm uppercase tracking-widest mb-4">About Amour Freights</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Built on Precision. Driven by Trust.</h2>
              <div className="space-y-4 text-neutral-400 leading-relaxed text-lg">
                <p>
                  Amour Freights is a logistics and freight services company focused on the responsible management and transportation of goods for businesses and individuals.
                </p>
                <p>
                  We operate with a clear philosophy: every shipment is handled with precision, professionalism, and accountability. Our commitment to reliability and clear communication sets us apart in an industry that demands excellence.
                </p>
                <p>
                  Starting with core freight services, we are building a scalable logistics platform designed to grow with our clients—from point-to-point transportation today to comprehensive storage and fleet solutions tomorrow.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { icon: <Clock size={32} />, title: 'Reliability First', desc: 'On-time delivery and transparent communication throughout every journey.' },
                { icon: <Shield size={32} />, title: 'Professional Handling', desc: 'Your goods are treated with the care and responsibility they deserve.' },
                { icon: <Truck size={32} />, title: 'Scalable Solutions', desc: 'Services designed to grow with your business needs and ambitions.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-6 p-6 bg-neutral-900/50 border border-neutral-800">
                  <div className="text-neutral-400 flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-neutral-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Request Section */}
      <section id="quote" className="py-24 bg-gradient-to-b from-neutral-900 to-black">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-neutral-500 text-sm uppercase tracking-widest mb-4">Get Started</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Request a Quote</h2>
            <p className="text-neutral-400 text-lg">
              Provide your shipment details and we'll respond with a professional quote
            </p>
          </div>

          {formSubmitted ? (
            <div className="bg-neutral-900 border border-neutral-700 p-12 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <ChevronRight className="text-black" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Quote Request Received</h3>
              <p className="text-neutral-400">
                Thank you for your inquiry. Our team will review your requirements and respond within 24 hours.
              </p>
            </div>
          ) : (
            <div className="bg-neutral-900 border border-neutral-800 p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleFormChange}
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Origin Location *</label>
                  <input
                    type="text"
                    name="origin"
                    value={formData.origin}
                    onChange={handleFormChange}
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Destination *</label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleFormChange}
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Cargo Type *</label>
                  <input
                    type="text"
                    name="cargoType"
                    value={formData.cargoType}
                    onChange={handleFormChange}
                    placeholder="e.g., Electronics, Furniture, Raw Materials"
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors placeholder-neutral-600"
                  />
                </div>
                <div>
                  <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Estimated Weight</label>
                  <input
                    type="text"
                    name="weight"
                    value={formData.weight}
                    onChange={handleFormChange}
                    placeholder="e.g., 500kg, 2 tons"
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors placeholder-neutral-600"
                  />
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm uppercase tracking-wider text-neutral-400 mb-2">Additional Details</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  rows={4}
                  placeholder="Special handling requirements, preferred timeline, or other relevant information"
                  className="w-full bg-black border border-neutral-700 px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors placeholder-neutral-600"
                ></textarea>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-white text-black py-4 text-sm uppercase tracking-wider font-semibold hover:bg-neutral-200 transition-all flex items-center justify-center"
              >
                Submit Quote Request <ChevronRight className="ml-2" size={18} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-neutral-900 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-white">AMOUR</span>
                <span className="text-neutral-500 ml-2">FREIGHTS</span>
              </div>
              <p className="text-neutral-500 text-sm leading-relaxed">
                Premium logistics. Handled with precision and responsibility.
              </p>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {['Home', 'Services', 'About', 'Quote'].map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="block text-neutral-500 hover:text-white transition-colors text-sm"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-neutral-500 text-sm">
                <p>Email: amourfreights@gmail.com</p>
                <p>Operating: Local & Regional</p>
                <p className="text-xs text-neutral-600 mt-4">
                  Future tracking portal and client login coming soon
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-900 pt-8 text-center text-neutral-600 text-sm">
            <p>&copy; {new Date().getFullYear()} Amour Freights. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AmourFreights;