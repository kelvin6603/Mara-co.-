import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, Calendar, Users, MapPin, Shield, Star, Clock } from 'lucide-react';
import { initAuth, googleSignIn, getAccessToken } from '../lib/firebase';
import { addEventToCalendar } from '../lib/calendar';
import { sendEmail } from '../lib/gmail';
import { addTaskToDefaultList } from '../lib/tasks';
import { sendMessageToChatSpace } from '../lib/chat';
import { createDietaryForm } from '../lib/forms';
import { User } from 'firebase/auth';
import safariBg from '../assets/images/wildebeest_migration_1_1785621674090.jpg';

export function BookingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    const unsubscribe = initAuth(
      (user) => {
        setUser(user);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setError('');
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err: any) {
      console.error('Login failed:', err);
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || needsAuth) {
      setError('Please sign in to submit a booking.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // 1. Add to Google Calendar
      let eventId = null;
      try {
        const endDate = new Date(date);
        endDate.setDate(endDate.getDate() + 5); // Default to 5 days later
        const endDateStr = endDate.toISOString().split('T')[0];

        const calendarResult = await addEventToCalendar({
          summary: `Safari Trip: ${destination}`,
          description: `Your upcoming adventure in Kenya with Mara&Co. Destination: ${destination}`,
          startDate: date,
          endDate: endDateStr
        });
        eventId = calendarResult.id;
      } catch (calError) {
        console.error("Calendar sync failed", calError);
      }

      // 2. Add to Google Tasks
      try {
        await addTaskToDefaultList({
          title: `Prepare for Safari: ${destination}`,
          notes: 'Pack light, check passport validity, and consult your doctor regarding vaccinations for Kenya.',
          due: date
        });
      } catch (taskError) {
        console.error("Task creation failed", taskError);
      }

      // 3. Send Confirmation Email via Gmail
      try {
        const emailBody = `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
            <div style="background-color: #b45309; padding: 20px; text-align: center; color: white;">
              <h1 style="margin: 0; font-size: 24px;">Mara & Co. Safaris</h1>
            </div>
            <div style="padding: 30px; border: 1px solid #eee; border-top: none;">
              <h2 style="color: #b45309; margin-top: 0;">Safari Booking Received</h2>
              <p>Hi there,</p>
              <p>Your booking request for <strong>${destination}</strong> starting on <strong>${date}</strong> has been successfully received!</p>
              <p>Our safari specialists are reviewing your request and will contact you within 24 hours to confirm your reservation and discuss the next steps.</p>
              <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <h3 style="margin-top: 0; color: #92400e; font-size: 16px;">Next Steps</h3>
                <ul style="margin-bottom: 0; color: #92400e; padding-left: 20px;">
                  <li>Look out for a call or email from our team</li>
                  <li>Check your Google Calendar for your trip dates</li>
                  <li>Check your Google Tasks for preparation steps</li>
                </ul>
              </div>
              <p>Warm regards,<br><strong>Mara&Co. Safari Team</strong></p>
            </div>
          </div>
        `;
        
        await sendEmail({
          to: user.email || '',
          subject: 'Your Safari Booking with Mara&Co.',
          body: emailBody
        });
        
        const adminEmailBody = `
          <h2>New Safari Booking Request</h2>
          <p><strong>Customer:</strong> ${user.email}</p>
          <p><strong>Destination:</strong> ${destination}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p>Please check the admin dashboard or database for more details.</p>
        `;
        
        await sendEmail({
          to: 'kelvinmuriuki9701@gmail.com',
          subject: `New Booking Request: ${destination}`,
          body: adminEmailBody
        });
      } catch (emailError) {
        console.error("Email sending failed", emailError);
      }

      try {
        const { createAndSendToSpace } = await import('../lib/chat');
        await createAndSendToSpace(
          'Safari Bookings', 
          `New Safari Booking Request!\nCustomer: ${user.email}\nDestination: ${destination}\nDate: ${date}`
        );
      } catch (chatError) {
        console.error("Chat sending failed", chatError);
      }

      try {
        const form = await createDietaryForm(`Dietary Requirements - ${user.email}`);
        console.log("Created dietary form: ", form.responderUri);
      } catch (formError) {
        console.error("Form creation failed", formError);
      }

      // 4. Save to backend (Cloud SQL via Express)
      const idToken = await user.getIdToken();
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`
        },
        body: JSON.stringify({
          destination,
          date,
          eventId
        })
      });

      if (!res.ok) throw new Error('Failed to save booking to database');

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'An error occurred during booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-white p-10 rounded-[2rem] shadow-2xl text-center border border-stone-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-green-50 to-white"></div>
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10 shadow-inner">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6 relative z-10">Request Received!</h2>
          <p className="text-stone-600 mb-8 text-lg leading-relaxed relative z-10">
            Thank you for choosing Mara&Co. We've added the preliminary dates to your Google Calendar and a preparation checklist to your Google Tasks. 
            <br/><br/>
            Our safari specialists will contact you within 24 hours to confirm your reservation and finalize the details of your trip.
          </p>
          <div className="bg-stone-50 p-6 rounded-2xl mb-10 text-left border border-stone-200">
            <h3 className="font-semibold text-stone-900 mb-2">What happens next?</h3>
            <ul className="space-y-3 text-stone-600">
              <li className="flex items-start"><CheckCircle className="w-5 h-5 text-amber-600 mr-2 shrink-0 mt-0.5"/> <span>Review of your preferences by our team</span></li>
              <li className="flex items-start"><CheckCircle className="w-5 h-5 text-amber-600 mr-2 shrink-0 mt-0.5"/> <span>Confirmation email with detailed itinerary</span></li>
              <li className="flex items-start"><CheckCircle className="w-5 h-5 text-amber-600 mr-2 shrink-0 mt-0.5"/> <span>Secure payment link to lock in your dates</span></li>
            </ul>
          </div>
          <a href="#" className="inline-block bg-amber-700 hover:bg-amber-800 text-stone-50 px-10 py-4 rounded-full font-medium transition-colors text-lg shadow-lg hover:shadow-xl w-full sm:w-auto">
            Return to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col lg:flex-row min-h-screen">
        
        {/* Left Side - Image & Copy (Hidden on smaller screens) */}
        <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 relative bg-stone-900 overflow-hidden">
          <img 
            src={safariBg} 
            alt="Safari Landscape" 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent"></div>
          
          <div className="relative z-10 flex flex-col justify-end p-12 xl:p-16 h-full text-stone-50">
            <h1 className="text-5xl xl:text-6xl font-serif font-bold mb-6 leading-tight">
              Begin Your<br/>Wild Adventure
            </h1>
            <p className="text-xl text-stone-300 mb-10 max-w-md leading-relaxed">
              Experience the untamed beauty of Kenya with our expertly curated safari packages.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-amber-700/20 flex items-center justify-center backdrop-blur-md border border-amber-700/30">
                  <Shield className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Secure Booking</h3>
                  <p className="text-stone-400 text-sm">No payment required until confirmation</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-amber-700/20 flex items-center justify-center backdrop-blur-md border border-amber-700/30">
                  <Star className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Expert Guides</h3>
                  <p className="text-stone-400 text-sm">Local professionals with years of experience</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-amber-700/20 flex items-center justify-center backdrop-blur-md border border-amber-700/30">
                  <Clock className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Fast Response</h3>
                  <p className="text-stone-400 text-sm">We'll get back to you within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-7/12 xl:w-1/2 flex flex-col justify-center px-4 sm:px-8 lg:px-12 xl:px-20 py-12">
          <div className="mb-8 lg:hidden">
            <h1 className="text-4xl font-serif font-bold text-stone-900 mb-3">Book Your Safari</h1>
            <p className="text-stone-600">Fill out the form below to begin planning your dream Kenyan adventure.</p>
          </div>
          
          <div className="w-full max-w-2xl mx-auto">
            <a href="#" className="inline-flex items-center text-amber-700 hover:text-amber-800 font-medium transition-colors mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </a>

            <form onSubmit={handleSubmit} className="space-y-10">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-5 rounded-2xl mb-8 flex items-start shadow-sm">
                  <span className="block sm:inline">{error}</span>
                </div>
              )}
              
              {needsAuth ? (
                <div className="bg-gradient-to-br from-amber-50 to-orange-50/30 rounded-3xl p-10 text-center border border-amber-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Calendar className="w-32 h-32 text-amber-900" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-4 relative z-10">Sign in to book your safari</h3>
                  <p className="text-stone-600 mb-8 max-w-md mx-auto relative z-10 leading-relaxed">
                    We use your Google account to automatically sync your upcoming safari to your calendar and prepare a personalized packing checklist in your tasks.
                  </p>
                  <button 
                    type="button" 
                    onClick={handleLogin}
                    disabled={isLoggingIn}
                    className="gsi-material-button mx-auto bg-white border border-stone-200 text-stone-700 px-8 py-4 rounded-full flex items-center font-medium hover:bg-stone-50 transition-all shadow-md hover:shadow-lg relative z-10"
                  >
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-6 h-6 mr-4" style={{display: 'block'}}>
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                      <path fill="none" d="M0 0h48v48H0z"></path>
                    </svg>
                    <span className="text-lg">{isLoggingIn ? 'Signing in...' : 'Sign in with Google'}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-10">
                  <div className="bg-green-50 text-green-800 p-5 rounded-2xl flex items-center border border-green-100 shadow-sm">
                    <CheckCircle className="w-6 h-6 mr-4 shrink-0" />
                    <span className="font-medium">Signed in securely as <strong>{user?.email}</strong></span>
                  </div>

                  {/* Section 1: Trip Details */}
                  <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100">
                    <h3 className="text-xl font-bold text-stone-900 border-b border-stone-200 pb-4 mb-6 flex items-center">
                      <MapPin className="w-6 h-6 mr-3 text-amber-700" />
                      Trip Preferences
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-stone-700 mb-2">Select Package / Destination</label>
                        <select required value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none text-stone-800 shadow-sm appearance-none cursor-pointer">
                          <option value="">Choose an option...</option>
                          <option>The Great Migration Experience (5 Days)</option>
                          <option>Classic Kenya Explorer (8 Days)</option>
                          <option>Bush & Beach Retreat (10 Days)</option>
                          <option>Samburu Special Five (4 Days)</option>
                          <option>Lakes & Rift Valley (5 Days)</option>
                          <option>Ol Pejeta Rhino Conservation (6 Days)</option>
                          <option>Custom Tailored Safari</option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-stone-700 mb-2">Accommodation Level</label>
                        <select required className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none text-stone-800 shadow-sm appearance-none cursor-pointer">
                          <option value="">Choose an option...</option>
                          <option>Luxury (5-Star Lodges & Camps)</option>
                          <option>Mid-Range (4-Star Lodges)</option>
                          <option>Authentic Bush Camps</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Dates & Guests */}
                  <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100">
                    <h3 className="text-xl font-bold text-stone-900 border-b border-stone-200 pb-4 mb-6 flex items-center">
                      <Calendar className="w-6 h-6 mr-3 text-amber-700" />
                      Dates & Guests
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-stone-700 mb-2">Estimated Arrival Date</label>
                        <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none text-stone-800 shadow-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">Number of Adults</label>
                        <input required type="number" min="1" className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none text-stone-800 shadow-sm" placeholder="2" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">Number of Children</label>
                        <input type="number" min="0" className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none text-stone-800 shadow-sm" placeholder="0" />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Personal Info */}
                  <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100">
                    <h3 className="text-xl font-bold text-stone-900 border-b border-stone-200 pb-4 mb-6 flex items-center">
                      <Users className="w-6 h-6 mr-3 text-amber-700" />
                      Contact Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">First Name</label>
                        <input required type="text" className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none text-stone-800 shadow-sm" placeholder="John" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">Last Name</label>
                        <input required type="text" className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none text-stone-800 shadow-sm" placeholder="Doe" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-stone-700 mb-2">Phone Number</label>
                        <input required type="tel" className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none text-stone-800 shadow-sm" placeholder="+1 (555) 000-0000" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">Additional Notes / Special Requirements</label>
                      <textarea rows={4} className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none resize-none text-stone-800 shadow-sm" placeholder="Dietary requirements, special occasions, specific animals you want to see..."></textarea>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button 
                      type="submit" 
                      disabled={isSubmitting || needsAuth} 
                      className="w-full bg-amber-700 hover:bg-amber-800 disabled:opacity-70 disabled:cursor-not-allowed text-stone-50 py-5 rounded-2xl font-bold transition-all text-lg flex items-center justify-center shadow-lg hover:shadow-xl active:scale-[0.98]"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing Request...
                        </>
                      ) : (
                        <>
                          Submit Booking Request
                          <ArrowLeft className="w-5 h-5 ml-3 rotate-180" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-sm text-stone-500 mt-6 flex items-center justify-center">
                      <Shield className="w-4 h-4 mr-2" />
                      No payment is required to submit a request. Our team will verify availability first.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

