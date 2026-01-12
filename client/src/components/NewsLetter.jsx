import { useState } from "react";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // In a real app, you would send this to your backend
      console.log("Subscribed with email:", email);
      setSubmitted(true);
      setEmail("");
      
      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="my-16 py-12 px-4 md:px-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Never Miss a Deal!
        </h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
          Subscribe to get the latest offers, new arrivals, and exclusive discounts delivered straight to your inbox.
        </p>
        
        {submitted ? (
          <div className="bg-white/20 backdrop-blur-sm rounded-lg py-6 px-8 max-w-md mx-auto">
            <div className="flex flex-col items-center justify-center">
              <svg className="w-12 h-12 text-white mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <h3 className="text-xl font-semibold text-white mb-2">Thank You!</h3>
              <p className="text-white/90">You've been subscribed to our newsletter.</p>
            </div>
          </div>
        ) : (
          <form 
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto"
          >
            <div className="w-full sm:w-2/3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-6 py-4 rounded-full text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30 shadow-lg"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-600 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Subscribe
            </button>
          </form>
        )}
        
        <p className="text-white/70 text-sm mt-6">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </div>
  );
};
export default NewsLetter;