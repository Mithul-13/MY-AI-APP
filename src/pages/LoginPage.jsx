import React, { useState } from 'react';

const LoginPage = ({ onLogin }) => {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (mobile.length >= 10) {
      // Mock sending OTP
      console.log('Sending OTP to', mobile);
      setOtpSent(true);
      alert('OTP Sent! Use 1234 to log in.');
    } else {
      alert('Please enter a valid mobile number.');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (otp === '1234') { // Mock OTP verification
      onLogin(mobile);
    } else {
      alert('Invalid OTP.');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary">Femshield</h1>
          <p className="text-gray-500">Your safety, our priority.</p>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div>
              <label htmlFor="mobile" className="sr-only">Mobile Number</label>
              <input
                type="tel"
                id="mobile"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter Mobile Number"
                className="w-full px-4 py-2 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <button type="submit" className="w-full py-2 font-bold text-white uppercase bg-primary rounded-md hover:bg-pink-700 focus:outline-none">
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="otp" className="sr-only">OTP</label>
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="w-full px-4 py-2 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <button type="submit" className="w-full py-2 font-bold text-white uppercase bg-primary rounded-md hover:bg-pink-700 focus:outline-none">
              Verify & Proceed
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;