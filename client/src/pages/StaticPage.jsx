import { useParams } from "react-router-dom";

const StaticPage = () => {
  const { page } = useParams();
  
  // Content mapping for different pages
  const pageContent = {
    "about": {
      title: "About Us",
      content: `
        <p>Welcome to GroceryApp, your trusted partner for fresh, quality groceries delivered right to your doorstep. Founded with a passion for healthy living and community service, we've been providing families with the finest selection of fresh produce, pantry staples, and specialty items since our inception.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Our Mission</h2>
        <p>Our mission is to make healthy, fresh food accessible to everyone by offering a seamless shopping experience with competitive prices, exceptional quality, and outstanding customer service. We believe that good food is the foundation of a healthy lifestyle and strong communities.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Quality Assurance</h2>
        <p>Every product in our inventory is carefully selected and sourced from trusted suppliers. Our team inspects all produce and goods to ensure they meet our high standards for freshness and quality. We work directly with local farmers and producers whenever possible to bring you the best products while supporting our community.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Sustainability</h2>
        <p>We're committed to sustainable practices that protect our environment for future generations. From eco-friendly packaging to energy-efficient delivery vehicles, we continuously look for ways to reduce our environmental impact while serving you better.</p>
      `
    },
    "careers": {
      title: "Careers",
      content: `
        <p>Join our team at GroceryApp and be part of a company that's revolutionizing the way people shop for groceries. We're always looking for passionate, dedicated individuals who share our commitment to quality, service, and innovation.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Why Work With Us?</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Competitive salary and benefits package</li>
          <li>Opportunity to make a real impact in your community</li>
          <li>Dynamic, fast-paced work environment</li>
          <li>Continuous learning and professional development</li>
          <li>Employee discount on groceries</li>
          <li>Flexible work arrangements</li>
        </ul>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Current Openings</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div class="border border-gray-200 rounded-lg p-4">
            <h3 class="font-semibold text-lg">Delivery Driver</h3>
            <p class="text-gray-600 text-sm">Full-time • Competitive pay</p>
            <p class="mt-2">Help deliver fresh groceries to our customers in a timely and friendly manner.</p>
          </div>
          <div class="border border-gray-200 rounded-lg p-4">
            <h3 class="font-semibold text-lg">Customer Service Representative</h3>
            <p class="text-gray-600 text-sm">Part-time • Flexible hours</p>
            <p class="mt-2">Assist customers with their orders and provide excellent service.</p>
          </div>
          <div class="border border-gray-200 rounded-lg p-4">
            <h3 class="font-semibold text-lg">Warehouse Associate</h3>
            <p class="text-gray-600 text-sm">Full-time • Benefits included</p>
            <p class="mt-2">Help with receiving, sorting, and preparing orders for delivery.</p>
          </div>
          <div class="border border-gray-200 rounded-lg p-4">
            <h3 class="font-semibold text-lg">Software Developer</h3>
            <p class="text-gray-600 text-sm">Full-time • Tech-focused</p>
            <p class="mt-2">Work on our cutting-edge grocery delivery platform.</p>
          </div>
        </div>
        
        <div class="mt-8 p-4 bg-indigo-50 rounded-lg">
          <h3 class="font-semibold text-lg mb-2">Can't find what you're looking for?</h3>
          <p>Send your resume to careers@groceryapp.com and tell us why you'd be a great fit for our team!</p>
        </div>
      `
    },
    "press": {
      title: "Press",
      content: `
        <p>For media inquiries, please contact our Press Team at press@groceryapp.com</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Company Facts</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Founded in 2020</li>
          <li>Headquartered in San Francisco, CA</li>
          <li>Serving over 50 cities across the United States</li>
          <li>More than 1 million happy customers</li>
          <li>Partnered with 500+ local farms and producers</li>
        </ul>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Recent News</h2>
        <div class="space-y-6 mt-4">
          <div>
            <h3 class="font-semibold text-lg">GroceryApp Expands to 10 New Cities</h3>
            <p class="text-gray-600 text-sm">June 15, 2023</p>
            <p class="mt-2">We're excited to announce our expansion to 10 new cities, bringing our fresh grocery delivery service to even more families across the country.</p>
          </div>
          <div>
            <h3 class="font-semibold text-lg">Sustainability Initiative Wins Industry Award</h3>
            <p class="text-gray-600 text-sm">March 22, 2023</p>
            <p class="mt-2">Our commitment to eco-friendly packaging and delivery methods has been recognized with the Green Business Excellence Award.</p>
          </div>
          <div>
            <h3 class="font-semibold text-lg">Partnership with Local Farms Reaches New Milestone</h3>
            <p class="text-gray-600 text-sm">January 10, 2023</p>
            <p class="mt-2">We've now partnered with over 500 local farms and producers, supporting local agriculture while providing our customers with the freshest possible products.</p>
          </div>
        </div>
      `
    },
    "blog": {
      title: "Blog",
      content: `
        <p>Welcome to the GroceryApp Blog, where we share tips, recipes, and stories to help you live a healthier, more sustainable life.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div class="border border-gray-200 rounded-lg overflow-hidden">
            <div class="h-48 bg-indigo-100"></div>
            <div class="p-4">
              <span class="text-xs text-indigo-600 font-medium">Recipes</span>
              <h3 class="font-semibold text-lg mt-1">5 Easy Weeknight Dinners</h3>
              <p class="text-gray-600 text-sm mt-2">Quick, healthy meals that the whole family will love.</p>
              <p class="text-gray-500 text-xs mt-3">May 15, 2023</p>
            </div>
          </div>
          <div class="border border-gray-200 rounded-lg overflow-hidden">
            <div class="h-48 bg-green-100"></div>
            <div class="p-4">
              <span class="text-xs text-green-600 font-medium">Health</span>
              <h3 class="font-semibold text-lg mt-1">The Benefits of Eating Seasonally</h3>
              <p class="text-gray-600 text-sm mt-2">Why choosing seasonal produce is better for your health and the environment.</p>
              <p class="text-gray-500 text-xs mt-3">April 28, 2023</p>
            </div>
          </div>
          <div class="border border-gray-200 rounded-lg overflow-hidden">
            <div class="h-48 bg-yellow-100"></div>
            <div class="p-4">
              <span class="text-xs text-yellow-600 font-medium">Sustainability</span>
              <h3 class="font-semibold text-lg mt-1">Reducing Food Waste in Your Home</h3>
              <p class="text-gray-600 text-sm mt-2">Simple tips to make your groceries last longer and reduce waste.</p>
              <p class="text-gray-500 text-xs mt-3">April 10, 2023</p>
            </div>
          </div>
          <div class="border border-gray-200 rounded-lg overflow-hidden">
            <div class="h-48 bg-purple-100"></div>
            <div class="p-4">
              <span class="text-xs text-purple-600 font-medium">Community</span>
              <h3 class="font-semibold text-lg mt-1">Supporting Local Farmers</h3>
              <p class="text-gray-600 text-sm mt-2">How our partnerships with local farms benefit our community.</p>
              <p class="text-gray-500 text-xs mt-3">March 22, 2023</p>
            </div>
          </div>
        </div>
        
        <div class="mt-8 text-center">
          <button class="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">View All Posts</button>
        </div>
      `
    },
    "partners": {
      title: "Partners",
      content: `
        <p>At GroceryApp, we believe in the power of partnership to create value for everyone involved - our customers, our partners, and our community. We're always looking to collaborate with like-minded businesses and organizations.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Become a Partner</h2>
        <p>If you're a local farm, producer, or business that aligns with our values, we'd love to hear from you. Partnering with GroceryApp gives you access to our growing customer base and our efficient distribution network.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Types of Partnerships</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          <div class="border border-gray-200 rounded-lg p-5 text-center">
            <div class="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4 4 0 003 15z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-lg">Local Farms</h3>
            <p class="text-gray-600 mt-2">Direct partnerships with local farms to source the freshest produce.</p>
          </div>
          <div class="border border-gray-200 rounded-lg p-5 text-center">
            <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-lg">Local Businesses</h3>
            <p class="text-gray-600 mt-2">Collaborations with local specialty food producers and artisans.</p>
          </div>
          <div class="border border-gray-200 rounded-lg p-5 text-center">
            <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-lg">Community Organizations</h3>
            <p class="text-gray-600 mt-2">Partnerships with local organizations to support community initiatives.</p>
          </div>
        </div>
        
        <div class="mt-8 p-6 bg-indigo-50 rounded-lg">
          <h3 class="font-semibold text-lg mb-3">Interested in Partnering With Us?</h3>
          <p>Contact our Partnerships Team at partners@groceryapp.com to learn more about collaboration opportunities.</p>
        </div>
      `
    },
    "help": {
      title: "Help Center",
      content: `
        <p>Welcome to the GroceryApp Help Center. We're here to help you with any questions or issues you might have.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div class="border border-gray-200 rounded-lg p-5">
            <h3 class="font-semibold text-lg mb-3">Account & Login</h3>
            <ul class="space-y-2">
              <li><a href="#" class="text-indigo-600 hover:underline">How to create an account</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Troubleshooting login issues</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Updating your profile information</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Password reset</a></li>
            </ul>
          </div>
          <div class="border border-gray-200 rounded-lg p-5">
            <h3 class="font-semibold text-lg mb-3">Orders & Delivery</h3>
            <ul class="space-y-2">
              <li><a href="#" class="text-indigo-600 hover:underline">Tracking your order</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Delivery timeframes</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Changing delivery address</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Order cancellation</a></li>
            </ul>
          </div>
          <div class="border border-gray-200 rounded-lg p-5">
            <h3 class="font-semibold text-lg mb-3">Payments & Pricing</h3>
            <ul class="space-y-2">
              <li><a href="#" class="text-indigo-600 hover:underline">Accepted payment methods</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Understanding pricing</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Refund policy</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Promo code usage</a></li>
            </ul>
          </div>
          <div class="border border-gray-200 rounded-lg p-5">
            <h3 class="font-semibold text-lg mb-3">Products & Quality</h3>
            <ul class="space-y-2">
              <li><a href="#" class="text-indigo-600 hover:underline">Product freshness guarantee</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Reporting product issues</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Special requests</a></li>
              <li><a href="#" class="text-indigo-600 hover:underline">Substitution policy</a></li>
            </ul>
          </div>
        </div>
        
        <div class="mt-8 p-6 bg-gray-50 rounded-lg">
          <h3 class="font-semibold text-lg mb-3">Still Need Help?</h3>
          <p>Contact our Customer Support Team:</p>
          <p class="mt-2"><strong>Email:</strong> support@groceryapp.com</p>
          <p class="mt-1"><strong>Phone:</strong> 1-800-GROCERY</p>
          <p class="mt-1"><strong>Hours:</strong> Monday-Friday, 8am-8pm EST</p>
        </div>
      `
    },
    "safety": {
      title: "Safety Information",
      content: `
        <p>Your safety is our top priority. We've implemented comprehensive measures to ensure your groceries are delivered safely and hygienically.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">COVID-19 Safety Measures</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>All team members undergo daily health screenings</li>
          <li>Mandatory mask-wearing during all customer interactions</li>
          <li>Contactless delivery options available</li>
          <li>Enhanced cleaning and sanitization protocols</li>
          <li>Regular temperature checks for all staff</li>
        </ul>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Food Safety Standards</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div>
            <h3 class="font-semibold text-lg mb-2">Temperature Control</h3>
            <p>We maintain proper cold chain logistics to ensure perishable items remain at safe temperatures from our facilities to your doorstep.</p>
          </div>
          <div>
            <h3 class="font-semibold text-lg mb-2">Quality Inspections</h3>
            <p>Every product undergoes rigorous quality checks before being approved for sale to ensure freshness and safety.</p>
          </div>
          <div>
            <h3 class="font-semibold text-lg mb-2">Packaging Standards</h3>
            <p>All products are packaged using food-safe materials and methods to prevent contamination and maintain freshness.</p>
          </div>
          <div>
            <h3 class="font-semibold text-lg mb-2">Traceability</h3>
            <p>We maintain detailed records of our supply chain to quickly identify and address any safety concerns.</p>
          </div>
        </div>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Driver Safety Protocols</h2>
        <p>Our delivery drivers follow strict safety protocols including vehicle sanitization, personal protective equipment usage, and contactless delivery procedures.</p>
        
        <div class="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 class="font-semibold text-lg mb-2">Report a Safety Concern</h3>
          <p>If you have any safety concerns about your order or delivery, please contact us immediately at safety@groceryapp.com or call 1-800-SAFETY.</p>
        </div>
      `
    },
    "cancellation": {
      title: "Cancellation Options",
      content: `
        <p>We understand that sometimes plans change. We've made our cancellation policy straightforward and customer-friendly.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Order Cancellation</h2>
        <div class="border border-gray-200 rounded-lg p-5 mt-4">
          <h3 class="font-semibold text-lg">Before Processing (Free)</h3>
          <p class="mt-2">If you cancel your order before it enters the processing stage, you'll receive a full refund with no cancellation fees.</p>
          <p class="mt-3 text-sm text-gray-600">How to cancel: Visit My Orders in your account and select the order you wish to cancel.</p>
        </div>
        
        <div class="border border-gray-200 rounded-lg p-5 mt-4">
          <h3 class="font-semibold text-lg">After Processing ($5 Fee)</h3>
          <p class="mt-2">If your order has already entered the processing stage, a $5 cancellation fee will apply. The remainder of your payment will be refunded.</p>
          <p class="mt-3 text-sm text-gray-600">How to cancel: Contact our Customer Support team at support@groceryapp.com</p>
        </div>
        
        <div class="border border-gray-200 rounded-lg p-5 mt-4">
          <h3 class="font-semibold text-lg">After Shipment (Non-refundable)</h3>
          <p class="mt-2">Once your order has been shipped, it cannot be cancelled. You may return items upon delivery following our return policy.</p>
          <p class="mt-3 text-sm text-gray-600">For issues with delivered items, please see our Return Policy.</p>
        </div>
        
        <h2 className="text-xl font-semibold mt-8 mb-3">Subscription Cancellation</h2>
        <p>For recurring subscriptions (like weekly produce boxes), you may cancel at any time with no fees. Cancellations take effect at the end of the current billing period.</p>
        
        <h2 className="text-xl font-semibold mt-8 mb-3">Return Policy</h2>
        <p>If you're not satisfied with your purchase, you can return items for a full refund within 7 days of delivery. Items must be unopened and in their original packaging. Perishable items must be returned within 2 days.</p>
        
        <div class="mt-8 p-4 bg-indigo-50 rounded-lg">
          <h3 class="font-semibold text-lg mb-2">Need Help With Cancellations?</h3>
          <p>Contact our Customer Support team at support@groceryapp.com or call 1-800-GROCERY for assistance with any cancellations or returns.</p>
        </div>
      `
    },
    "contact": {
      title: "Contact Us",
      content: `
        <p>We'd love to hear from you! Whether you have a question, feedback, or just want to say hello, our team is ready to help.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
            <div class="space-y-4">
              <div class="flex items-start">
                <div class="flex-shrink-0 mt-1">
                  <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div class="ml-3">
                  <h3 class="font-medium">Email Us</h3>
                  <p class="text-gray-600">support@groceryapp.com</p>
                  <p class="text-gray-600 text-sm mt-1">For general inquiries and support</p>
                </div>
              </div>
              
              <div class="flex items-start">
                <div class="flex-shrink-0 mt-1">
                  <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div class="ml-3">
                  <h3 class="font-medium">Call Us</h3>
                  <p class="text-gray-600">1-800-GROCERY</p>
                  <p class="text-gray-600 text-sm mt-1">Monday-Friday, 8am-8pm EST</p>
                </div>
              </div>
              
              <div class="flex items-start">
                <div class="flex-shrink-0 mt-1">
                  <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div class="ml-3">
                  <h3 class="font-medium">Visit Us</h3>
                  <p class="text-gray-600">123 Fresh Avenue</p>
                  <p class="text-gray-600">San Francisco, CA 94107</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">Send a Message</h2>
            <form class="space-y-4">
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" id="name" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" id="email" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700">Subject</label>
                <select id="subject" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                  <option>General Inquiry</option>
                  <option>Order Support</option>
                  <option>Product Feedback</option>
                  <option>Billing Question</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label for="message" class="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" rows="4" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
              </div>
              <button type="submit" class="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Send Message</button>
            </form>
          </div>
        </div>
        
        <div class="mt-12">
          <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
          <div class="space-y-4">
            <div class="border border-gray-200 rounded-lg p-4">
              <h3 class="font-medium">How long does delivery take?</h3>
              <p class="text-gray-600 mt-2">Most orders are delivered within 1-2 business days. Same-day delivery is available in select areas for an additional fee.</p>
            </div>
            <div class="border border-gray-200 rounded-lg p-4">
              <h3 class="font-medium">What areas do you serve?</h3>
              <p class="text-gray-600 mt-2">We currently serve 50+ cities across the United States. Enter your zip code on our homepage to check availability in your area.</p>
            </div>
            <div class="border border-gray-200 rounded-lg p-4">
              <h3 class="font-medium">Can I make special requests for my order?</h3>
              <p class="text-gray-600 mt-2">Yes! You can add special instructions during checkout. For specific product requests, please contact us in advance.</p>
            </div>
          </div>
        </div>
      `
    },
    "accessibility": {
      title: "Accessibility",
      content: `
        <p>GroceryApp is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying relevant accessibility standards.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Our Commitment</h2>
        <p>We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA as published by the Web Accessibility Initiative (WAI) of the World Wide Web Consortium (W3C).</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Accessibility Features</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Screen reader compatibility</li>
          <li>Keyboard navigation support</li>
          <li>Adjustable text size options</li>
          <li>High contrast mode</li>
          <li>Alternative text for images</li>
          <li>Closed captions for video content</li>
          <li>Simple, consistent navigation</li>
          <li>Clear, easy-to-read fonts</li>
        </ul>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Technical Information</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div>
            <h3 class="font-semibold text-lg mb-2">Compatibility</h3>
            <p>Our website is designed to work with assistive technologies including:</p>
            <ul class="list-disc pl-6 mt-2 text-sm">
              <li>JAWS Screen Reader</li>
              <li>NVDA Screen Reader</li>
              <li>VoiceOver on Mac/iOS</li>
              <li>TalkBack on Android</li>
            </ul>
          </div>
          <div>
            <h3 class="font-semibold text-lg mb-2">Browsers</h3>
            <p>We support accessibility features in:</p>
            <ul class="list-disc pl-6 mt-2 text-sm">
              <li>Chrome (latest version)</li>
              <li>Firefox (latest version)</li>
              <li>Safari (latest version)</li>
              <li>Edge (latest version)</li>
            </ul>
          </div>
        </div>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Feedback and Support</h2>
        <p>If you experience any accessibility barriers while using our website or mobile app, please let us know so we can improve your experience.</p>
        
        <div class="mt-4 p-4 bg-indigo-50 rounded-lg">
          <h3 class="font-semibold mb-2">Contact Our Accessibility Team</h3>
          <p><strong>Email:</strong> accessibility@groceryapp.com</p>
          <p><strong>Phone:</strong> 1-800-GROCERY (Press 5 for accessibility)</p>
          <p class="mt-2">We aim to respond to accessibility issues within 2 business days.</p>
        </div>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Continuous Improvement</h2>
        <p>We regularly review and improve our website's accessibility. If you have suggestions for improvements or encounter any accessibility barriers, please contact us.</p>
      `
    },
    "privacy": {
      title: "Privacy Policy",
      content: `
        <p>Last updated: ${new Date().toLocaleDateString()}</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Introduction</h2>
        <p>GroceryApp respects your privacy and is committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website or use our services and tell you about your privacy rights.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Data We Collect</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div>
            <h3 class="font-semibold text-lg mb-2">Personal Information</h3>
            <ul class="list-disc pl-6 space-y-1">
              <li>Name and contact details</li>
              <li>Billing and delivery addresses</li>
              <li>Payment information</li>
              <li>Order history</li>
            </ul>
          </div>
          <div>
            <h3 class="font-semibold text-lg mb-2">Usage Data</h3>
            <ul class="list-disc pl-6 space-y-1">
              <li>IP address and browser type</li>
              <li>Pages visited and time spent</li>
              <li>Device information</li>
              <li>Location data (with permission)</li>
            </ul>
          </div>
        </div>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">How We Use Your Data</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>To process and fulfill your orders</li>
          <li>To manage your account and provide customer support</li>
          <li>To improve our website and services</li>
          <li>To send you marketing communications (with your consent)</li>
          <li>To comply with legal obligations</li>
        </ul>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Data Security</h2>
        <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Your Rights</h2>
        <p>Under data protection laws, you have rights including:</p>
        <ul class="list-disc pl-6 space-y-2 mt-2">
          <li>The right to access your personal data</li>
          <li>The right to rectify inaccurate data</li>
          <li>The right to erase your data</li>
          <li>The right to restrict processing</li>
          <li>The right to data portability</li>
          <li>The right to withdraw consent</li>
        </ul>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Contact Us</h2>
        <p>If you have any questions about this privacy policy or your personal data, please contact our Data Protection Officer at privacy@groceryapp.com</p>
      `
    },
    "terms": {
      title: "Terms of Service",
      content: `
        <p>Last updated: ${new Date().toLocaleDateString()}</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Acceptance of Terms</h2>
        <p>By accessing or using the GroceryApp website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Use of Service</h2>
        <p>You agree to use our services only for lawful purposes and in accordance with these Terms. You must not:</p>
        <ul class="list-disc pl-6 space-y-2 mt-2">
          <li>Violate any applicable laws or regulations</li>
          <li>Infringe upon the rights of others</li>
          <li>Attempt to gain unauthorized access to our systems</li>
          <li>Interfere with the proper functioning of our services</li>
        </ul>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Account Registration</h2>
        <p>To access certain features, you may be required to create an account. You agree to:</p>
        <ul class="list-disc pl-6 space-y-2 mt-2">
          <li>Provide accurate and complete information</li>
          <li>Maintain and update your information as needed</li>
          <li>Keep your password confidential</li>
          <li>Notify us immediately of any unauthorized use</li>
        </ul>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Orders and Payments</h2>
        <p>All orders are subject to availability and confirmation. We reserve the right to refuse or cancel any order for any reason. Prices are subject to change without notice.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Limitation of Liability</h2>
        <p>GroceryApp shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of our services.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Governing Law</h2>
        <p>These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.</p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Changes to Terms</h2>
        <p>We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to our website.</p>
      `
    },
    "sitemap": {
      title: "Sitemap",
      content: `
        <p>Find your way around our website with this comprehensive sitemap.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          <div>
            <h3 class="font-semibold text-lg mb-3 text-indigo-600">Main Pages</h3>
            <ul class="space-y-2">
              <li><a href="/" class="text-gray-700 hover:text-indigo-600 hover:underline">Home</a></li>
              <li><a href="/products" class="text-gray-700 hover:text-indigo-600 hover:underline">All Products</a></li>
              <li><a href="/cart" class="text-gray-700 hover:text-indigo-600 hover:underline">Shopping Cart</a></li>
              <li><a href="/my-orders" class="text-gray-700 hover:text-indigo-600 hover:underline">My Orders</a></li>
            </ul>
          </div>
          
          <div>
            <h3 class="font-semibold text-lg mb-3 text-indigo-600">Product Categories</h3>
            <ul class="space-y-2">
              <li><a href="/products/vegetables" class="text-gray-700 hover:text-indigo-600 hover:underline">Vegetables</a></li>
              <li><a href="/products/fruits" class="text-gray-700 hover:text-indigo-600 hover:underline">Fruits</a></li>
              <li><a href="/products/dairy" class="text-gray-700 hover:text-indigo-600 hover:underline">Dairy</a></li>
              <li><a href="/products/bakery" class="text-gray-700 hover:text-indigo-600 hover:underline">Bakery</a></li>
              <li><a href="/products/meat" class="text-gray-700 hover:text-indigo-600 hover:underline">Meat & Poultry</a></li>
              <li><a href="/products/pantry" class="text-gray-700 hover:text-indigo-600 hover:underline">Pantry Staples</a></li>
            </ul>
          </div>
          
          <div>
            <h3 class="font-semibold text-lg mb-3 text-indigo-600">Account</h3>
            <ul class="space-y-2">
              <li><a href="/login" class="text-gray-700 hover:text-indigo-600 hover:underline">Login</a></li>
              <li><a href="/register" class="text-gray-700 hover:text-indigo-600 hover:underline">Register</a></li>
              <li><a href="/add-address" class="text-gray-700 hover:text-indigo-600 hover:underline">Address Management</a></li>
              <li><a href="/my-orders" class="text-gray-700 hover:text-indigo-600 hover:underline">Order History</a></li>
            </ul>
          </div>
          
          <div>
            <h3 class="font-semibold text-lg mb-3 text-indigo-600">Seller</h3>
            <ul class="space-y-2">
              <li><a href="/seller" class="text-gray-700 hover:text-indigo-600 hover:underline">Seller Dashboard</a></li>
              <li><a href="/seller/product-list" class="text-gray-700 hover:text-indigo-600 hover:underline">Product Management</a></li>
              <li><a href="/seller/orders" class="text-gray-700 hover:text-indigo-600 hover:underline">Order Management</a></li>
            </ul>
          </div>
          
          <div>
            <h3 class="font-semibold text-lg mb-3 text-indigo-600">Company</h3>
            <ul class="space-y-2">
              <li><a href="/about" class="text-gray-700 hover:text-indigo-600 hover:underline">About Us</a></li>
              <li><a href="/careers" class="text-gray-700 hover:text-indigo-600 hover:underline">Careers</a></li>
              <li><a href="/press" class="text-gray-700 hover:text-indigo-600 hover:underline">Press</a></li>
              <li><a href="/blog" class="text-gray-700 hover:text-indigo-600 hover:underline">Blog</a></li>
              <li><a href="/partners" class="text-gray-700 hover:text-indigo-600 hover:underline">Partners</a></li>
            </ul>
          </div>
          
          <div>
            <h3 class="font-semibold text-lg mb-3 text-indigo-600">Support</h3>
            <ul class="space-y-2">
              <li><a href="/help" class="text-gray-700 hover:text-indigo-600 hover:underline">Help Center</a></li>
              <li><a href="/safety" class="text-gray-700 hover:text-indigo-600 hover:underline">Safety Information</a></li>
              <li><a href="/cancellation" class="text-gray-700 hover:text-indigo-600 hover:underline">Cancellation Policy</a></li>
              <li><a href="/contact" class="text-gray-700 hover:text-indigo-600 hover:underline">Contact Us</a></li>
              <li><a href="/accessibility" class="text-gray-700 hover:text-indigo-600 hover:underline">Accessibility</a></li>
            </ul>
          </div>
          
          <div>
            <h3 class="font-semibold text-lg mb-3 text-indigo-600">Legal</h3>
            <ul class="space-y-2">
              <li><a href="/privacy" class="text-gray-700 hover:text-indigo-600 hover:underline">Privacy Policy</a></li>
              <li><a href="/terms" class="text-gray-700 hover:text-indigo-600 hover:underline">Terms of Service</a></li>
              <li><a href="/sitemap" class="text-gray-700 hover:text-indigo-600 hover:underline">Sitemap</a></li>
            </ul>
          </div>
        </div>
      `
    }
  };

  const pageData = pageContent[page] || {
    title: "Page Not Found",
    content: "<p>The page you're looking for doesn't exist or hasn't been created yet.</p>"
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">{pageData.title}</h1>
      <div 
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: pageData.content }}
      />
    </div>
  );
};

export default StaticPage;