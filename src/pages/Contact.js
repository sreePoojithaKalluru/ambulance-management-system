import React from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen py-10 bg-gray-100">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-10">Contact Us</h1>
        
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">📧 Email</h3>
                  <p>support@ambulancemanagement.com</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">📞 Phone</h3>
                  <p>+1 (555) 123-4567</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">🚨 Emergency</h3>
                  <p className="text-red-600 font-bold text-2xl">108 / 102</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">📍 Address</h3>
                  <p>123 Medical Center Blvd<br />Healthcare District, 12345</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-4">Send us a Message</h2>
              <form className="space-y-4">
                <div>
                  <label className="block font-semibold mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Subject</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="Subject"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Message</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="Your Message"
                  />
                </div>
                <button 
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t pt-8">
            <h3 className="text-xl font-bold mb-4">Office Hours</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="font-semibold">Monday - Friday</p>
                <p>9:00 AM - 6:00 PM</p>
              </div>
              <div>
                <p className="font-semibold">Saturday</p>
                <p>10:00 AM - 4:00 PM</p>
              </div>
              <div>
                <p className="font-semibold">Sunday</p>
                <p>Closed (Emergency services available 24/7)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

