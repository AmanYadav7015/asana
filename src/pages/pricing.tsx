import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function AsanaSalesPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyEmail: '',
    phoneNumber: '',
    companySize: '',
    country: '',
    message: '',
    agreedToPrivacy: false
  });

  const handleSubmit = () => {
    if (!formData.firstName || !formData.lastName || !formData.companyEmail || 
        !formData.phoneNumber || !formData.companySize || !formData.country || 
        !formData.message || !formData.agreedToPrivacy) {
      alert('Please fill in all required fields and agree to the Privacy Statement.');
      return;
    }
    console.log('Form submitted:', formData);
    alert('Form submitted successfully! Check console for data.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <div className="min-h-screen bg-pink-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <svg className="w-7 h-9" viewBox="0 0 28 36" fill="none">
              <circle cx="14" cy="9" r="4" fill="#F06A6A"/>
              <circle cx="7" cy="23" r="4" fill="#F06A6A"/>
              <circle cx="21" cy="23" r="4" fill="#F06A6A"/>
            </svg>
            <span className="text-2xl font-normal text-gray-900">asana</span>
          </div>
          <button className="bg-gray-900 text-white px-5 py-2 rounded text-sm font-medium hover:bg-gray-800">
            Get started
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[1fr_500px] gap-12">
          {/* Left Column */}
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight" style={{ color: '#6b1c3d' }}>
              Talk with our sales team
            </h1>
            
            <p className="text-gray-700 mb-6">
              Fill out your information and an Asana representative will reach out to you. If you're looking for product support,{' '}
              <a href="#" className="underline" style={{ color: '#6b1c3d' }}>visit our new Help Center</a>. Get answers to quick questions with these resources:
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0" style={{ backgroundColor: '#6b1c3d' }}>
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-gray-700">
                  <strong>Billing management:</strong>{' '}
                  <a href="#" className="underline" style={{ color: '#2d1b3d' }}>Access your billing page</a>
                </p>
              </div>

              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0" style={{ backgroundColor: '#2d1b3d' }}>
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-gray-700">
                  <strong>Subscription management:</strong>{' '}
                  <a href="#" className="underline" style={{ color: '#2d1b3d' }}>Upgrade or change your plan</a>
                </p>
              </div>

              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0" style={{ backgroundColor: '#2d1b3d' }}>
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-gray-700">
                  <strong>Account management:</strong>{' '}
                  <a href="#" className="underline" style={{ color: '#2d1b3d' }}>Manage your account</a>
                </p>
              </div>
            </div>

            {/* Testimonial Card */}
            <div className="bg-white rounded-lg p-8" style={{ border: '2px solid #2d1b3d' }}>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">skai</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Triple-digit growth is a lot for any organization, but for one of our size, with 15 years of history, it's very rapid. With Asana, our client success team can take on three times the number of clients per rep compared to the other business units.
              </p>
              <div>
                <p className="font-semibold text-gray-900">Kevin Weiss</p>
                <p className="text-sm text-gray-600">VP of Client Success, Skai</p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-8">
              <div className="mb-8 pb-6 border-b border-gray-200">
                <p className="text-sm text-gray-600 mb-4">Powering the world's best teams:</p>
                <div className="flex flex-wrap items-center gap-6">
                  <svg viewBox="0 0 60 20" className="h-4">
                    <text x="0" y="15" className="text-xs font-semibold fill-current text-gray-900">affirm</text>
                  </svg>
                  <svg viewBox="0 0 70 20" className="h-4">
                    <text x="0" y="15" className="text-xs font-bold fill-current text-gray-900">amazon</text>
                  </svg>
                  <svg viewBox="0 0 60 20" className="h-5">
                    <text x="0" y="15" className="text-sm font-semibold fill-current" style={{ fill: '#F24E1E' }}>figma</text>
                  </svg>
                  <svg viewBox="0 0 70 20" className="h-4">
                    <text x="0" y="15" className="text-xs font-semibold fill-current text-gray-900">OpenAI</text>
                  </svg>
                  <svg viewBox="0 0 80 20" className="h-4">
                    <text x="0" y="15" className="text-xs font-medium fill-current text-gray-900">accenture</text>
                  </svg>
                  <div className="flex items-center">
                    <svg viewBox="0 0 20 20" className="w-5 h-5 mr-1">
                      <circle cx="10" cy="10" r="8" fill="#EE3322"/>
                    </svg>
                    <span className="text-xs font-bold text-gray-900">BUZZFEED</span>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="e.g., John"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Smith"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Company Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="companyEmail"
                      placeholder="name@company.com"
                      value={formData.companyEmail}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="+1 555 555 5555"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Company Size <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="companySize"
                        value={formData.companySize}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded appearance-none focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm bg-white"
                      >
                        <option value="">Select...</option>
                        <option value="1-10">1-10</option>
                        <option value="11-50">11-50</option>
                        <option value="51-200">51-200</option>
                        <option value="201-500">201-500</option>
                        <option value="501+">501+</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Country <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded appearance-none focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm bg-white"
                      >
                        <option value="">Select...</option>
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="IN">India</option>
                        <option value="AU">Australia</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    What would you like to discuss? <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="discussTopic"
                      className="w-full px-3 py-2 border border-gray-300 rounded appearance-none focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm bg-white"
                    >
                      <option value="">Select...</option>
                      <option value="sales">Talk to Sales</option>
                      <option value="demo">Schedule a Demo</option>
                      <option value="migration">Migration Support</option>
                      <option value="enterprise">Enterprise Solutions</option>
                      <option value="other">Other</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    How can our team help you? <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your team and provide some details about a project or process you would like to track in Asana."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm resize-none"
                  />
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    name="agreedToPrivacy"
                    checked={formData.agreedToPrivacy}
                    onChange={handleChange}
                    className="mt-1 mr-2.5 w-4 h-4"
                  />
                  <label className="text-sm text-gray-700">
                    By checking the box and clicking "Submit", you are agreeing to Asana's{' '}
                    <a href="#" className="underline" style={{ color: '#2d1b3d' }}>Privacy Statement</a>.
                  </label>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gray-900 text-white py-3 rounded font-medium hover:bg-gray-800 transition text-sm"
                >
                  Submit
                </button>

                <p className="text-xs" style={{ color: '#d4a017' }}>
                  * Fields marked with an asterisk ( * ) are required.
                </p>

                <p className="text-xs text-gray-600 leading-relaxed">
                  By completing and submitting this form, you will receive information, offers, tips, and promotions from Asana. To learn more about how Asana uses your information, see our{' '}
                  <a href="#" className="underline" style={{ color: '#2d1b3d' }}>Privacy Statement</a>.
                </p>

                <p className="text-xs text-gray-600 leading-relaxed">
                  By submitting this form, you agree that Asana may share this information with its authorized Solution Partners, and that you may be contacted about this inquiry by Asana or a partner of Asana.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 mt-12" style={{ backgroundColor: '#6d2077' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="flex items-center gap-6 text-white">
              <span className="text-sm">© 2025 Asana, Inc.</span>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span className="text-sm">English</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-white">
              <a href="#" className="text-sm hover:underline">Terms & Privacy</a>
              <div className="flex gap-4 text-base">
                <a href="#" className="hover:opacity-80">𝕏</a>
                <a href="#" className="hover:opacity-80">in</a>
                <a href="#" className="hover:opacity-80">℗</a>
                <a href="#" className="hover:opacity-80">f</a>
                <a href="#" className="hover:opacity-80">▶</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}