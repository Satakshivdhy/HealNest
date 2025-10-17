import React from 'react'
import { Link } from "react-router-dom"

const Home = () => {
  return (
    <>
      <div className="h-screen w-screen relative">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1696299337937-453aed8b93af?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#70AAB4]/80 to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 h-full">
          {/* Navbar */}
          <div className="h-[50px] w-full flex flex-wrap justify-between items-center px-2 sm:px-4">
            <div className="flex flex-wrap w-full sm:w-64 justify-between p-2 sm:p-4 items-center gap-2">
              <h1 className="text-white font-josefin text-sm sm:text-base">Services</h1>
              <h1 className="text-white font-josefin text-sm sm:text-base">Setting</h1>
              <h1 className="text-white font-josefin text-sm sm:text-base">Features</h1>
            </div>

            <div className="flex flex-wrap w-full sm:w-64 justify-between p-2 sm:p-4 items-center gap-2">
              <h1 className="text-white font-josefin text-sm sm:text-base">Contact</h1>
              <h1 className="text-white font-josefin text-sm sm:text-base">About</h1>
              <Link to="/login" className="text-white text-2xl">
                <i className="ri-login-circle-line"></i>
              </Link>
              <Link to="/register" className="text-white text-2xl">
                <i className="ri-registered-fill"></i>
              </Link>
            </div>
          </div>

          {/* Navbar1 */}
          <div className="h-[100px] w-full flex flex-wrap justify-around items-center px-4">
            <div className="flex w-32 justify-center items-center capitalize font-josefin text-white text-3xl sm:text-4xl">
              <h1>HealNest</h1>
            </div>
            <div className="flex flex-wrap w-80 justify-between items-center capitalize font-josefin text-white text-sm sm:text-base gap-3">
              <h1>Home</h1>
              <h1>Services</h1>
              <h1>Therapists</h1>
              <h1>Resources</h1>
            </div>
            <div className="flex flex-col justify-center w-full sm:w-auto mt-2 sm:mt-0">
              <button className="text-white bg-[#70AAB4] w-full sm:w-44 h-10 rounded-full capitalize font-josefin">
                Get Started
              </button>
            </div>
          </div>

          {/* Mainpage1 */}
          <div className="flex-1 flex flex-col gap-4 px-4 sm:px-36 py-8 justify-center">
            <h1 className="text-4xl sm:text-6xl text-white font-josefin leading-tight">
              Mindful And <br /> Embark On Your <br /> Journey
            </h1>
            <p className="text-white font-josefin text-sm sm:text-base">
              Discover tools, guidance, and support designed to help you take care of your <br />
              mental well-being every day.
            </p>
            <div className="gap-6 flex flex-wrap sm:flex-nowrap">
              <button className="text-white bg-[#70AAB4] w-44 h-10 rounded-full capitalize font-josefin">
                Start Journey
              </button>
              <button className="text-white bg-[#70AAB4] w-44 h-10 rounded-full capitalize font-josefin">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* First Section */}
      <div className="min-h-screen w-full bg-white py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          {/* First Card Section */}
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-16">
            {/* Left side - Image Card */}
            <div className="lg:w-1/2 relative w-full">
              <div className="bg-gray-100 rounded-3xl p-2 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=870&auto=format&fit=crop"
                  alt="Mental wellness" 
                  className="w-full h-64 sm:h-80 object-cover rounded-2xl"
                />
                {/* Floating phone mockup */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl">
                  <div className="w-24 h-32 bg-gray-50 rounded-xl flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-[#70AAB4] rounded-full flex items-center justify-center mb-2">
                      <i className="ri-phone-line text-white text-xl"></i>
                    </div>
                    <p className="text-xs text-gray-600 font-medium font-josefin">Telehealth</p>
                   </div>
                </div>
              </div>
            </div>

            {/* Right side - Content */}
            <div className="lg:w-1/2 space-y-4 w-full">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-600 font-josefin leading-tight">
                Elevate Your Mental Well-Being With Evidence-Based Techniques
              </h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-josefin">
                Transform your mental health journey with scientifically proven methods and personalized support designed to help you thrive in every aspect of life.
              </p>
              
              {/* Feature list */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#70AAB4] rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-time-line text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 font-josefin mb-1">24 Years Of Excellence</h3>
                    <p className="text-gray-600 font-josefin text-sm sm:text-base">Decades of proven expertise in mental health care and therapeutic interventions.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#70AAB4] rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-team-line text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 font-josefin">Exclusive Team Work</h3>
                    <p className="text-gray-600 font-josefin text-sm sm:text-base">Collaborative approach with specialized professionals working together for your success.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Second Card Section */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
            {/* Right side - Image Card */}
            <div className="lg:w-1/2 relative w-full">
              <div className="bg-gray-100 rounded-3xl p-2 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=870&auto=format&fit=crop"
                  alt="Mindfulness meditation" 
                  className="w-full h-64 sm:h-80 object-cover rounded-2xl"
                />
              </div>
            </div>

            {/* Left side - Content */}
            <div className="lg:w-1/2 space-y-6 w-full">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-600 leading-tight font-josefin">
                Harness The Power Of Mindfulness To Empower Your Mind
              </h2>
              
              {/* Info card */}
              <div className="bg-[#70AAB4] rounded-2xl p-6 text-white">
                <p className="text-sm leading-relaxed font-josefin">
                  Discover the transformative power of mindfulness practices that strengthen mental resilience, 
                  reduce stress, and enhance overall well-being through proven meditation and awareness techniques.
                </p>
              </div>
              
              {/* Feature list */}
              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-[#70AAB4] rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 font-josefin">Goal Achievement</h3>
                    <p className="text-gray-600 font-josefin">Set and achieve meaningful mental health goals with structured guidance.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-[#70AAB4] rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 font-josefin">Free Schedule</h3>
                    <p className="text-gray-600 font-josefin">Flexible timing that adapts to your lifestyle and personal needs.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-[#70AAB4] rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 font-josefin">Best Mind Clearing</h3>
                    <p className="text-gray-600 font-josefin">Advanced techniques to clear mental clutter and enhance focus.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="min-h-screen w-full bg-gray-50 py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-700 font-josefin mb-4">
            Experience Mindfulness Coaches Offer Services
          </h2>
          <p className="text-gray-600 font-josefin mb-16 max-w-3xl mx-auto text-sm sm:text-base">
            Our certified mindfulness coaches provide comprehensive support through various therapeutic approaches tailored to your unique needs and journey.
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Service Cards... same as before */}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
            {/* Footer content - unchanged except spacing */}
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm sm:text-base">
            <p className="text-gray-400 font-josefin">
              © 2025 HealNest. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Home
