import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, Calendar, Users, MapPin } from 'lucide-react';
import { initAuth, googleSignIn, getAccessToken } from '../lib/firebase';
import { addEventToCalendar } from '../lib/calendar';
import { User } from 'firebase/auth';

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
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err) {
      console.error('Login failed:', err);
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
        // Continue even if calendar fails, but ideally we'd show a warning
      }

      // 2. Save to backend (Cloud SQL via Express)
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
      <div className="pt-32 pb-24 min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-stone-900 mb-4">Booking Received</h2>
          <p className="text-stone-600 mb-8">
            Thank you for choosing Mara&Co. Our safari specialists will contact you within 24 hours to confirm your reservation and finalize the details of your trip.
          </p>
          <a href="#" className="inline-block bg-amber-700 hover:bg-amber-800 text-stone-50 px-8 py-3 rounded-full font-medium transition-colors">
            Return to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <a href="#" className="inline-flex items-center text-amber-700 hover:text-amber-800 font-medium transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </a>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100">
        <div className="bg-stone-900 px-8 py-10 text-center">
          <h1 className="text-4xl font-serif text-stone-50 mb-4">Book Your Safari</h1>
          <p className="text-stone-400 max-w-xl mx-auto">
            Fill out the form below to begin planning your dream Kenyan adventure. We'll customize every detail to your preferences.
          </p>
        </div>

        <form 
          className="p-8 md:p-12 space-y-8"
          onSubmit={handleSubmit}
        >
          {error && (
            <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6">
              {error}
            </div>
          )}
          
          {needsAuth ? (
            <div className="bg-amber-50 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold text-stone-900 mb-2">Sign in to book your safari</h3>
              <p className="text-stone-600 mb-6">You need to sign in with your Google account to sync the booking to your calendar and secure your reservation.</p>
              <button 
                type="button" 
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="gsi-material-button mx-auto bg-white border border-stone-300 text-stone-700 px-6 py-3 rounded-full flex items-center font-medium hover:bg-stone-50 transition-colors shadow-sm"
              >
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5 mr-3" style={{display: 'block'}}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  <path fill="none" d="M0 0h48v48H0z"></path>
                </svg>
                {isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
              </button>
            </div>
          ) : (
            <>
              <div className="bg-green-50 text-green-800 p-4 rounded-xl flex items-center mb-6">
                <CheckCircle className="w-5 h-5 mr-3" />
                Signed in as {user?.email}
              </div>
          {/* Section 1: Trip Details */}
          <div>
            <h3 className="text-xl font-bold text-stone-900 border-b border-stone-200 pb-2 mb-6 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-amber-700" />
              Trip Preferences
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Select Package / Destination</label>
                <select required value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none text-stone-700">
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
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Accommodation Level</label>
                <select required className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none text-stone-700">
                  <option value="">Choose an option...</option>
                  <option>Luxury (5-Star Lodges & Camps)</option>
                  <option>Mid-Range (4-Star Lodges)</option>
                  <option>Authentic Bush Camps</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Dates & Guests */}
          <div>
            <h3 className="text-xl font-bold text-stone-900 border-b border-stone-200 pb-2 mb-6 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-amber-700" />
              Dates & Guests
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Estimated Arrival Date</label>
                <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Number of Adults</label>
                <input required type="number" min="1" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Number of Children</label>
                <input type="number" min="0" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="0" />
              </div>
            </div>
          </div>

          {/* Section 3: Personal Info */}
          <div>
            <h3 className="text-xl font-bold text-stone-900 border-b border-stone-200 pb-2 mb-6 flex items-center">
              <Users className="w-5 h-5 mr-2 text-amber-700" />
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">First Name</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Last Name</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Phone Number</label>
                <input required type="tel" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none" placeholder="+1 (555) 000-0000" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Additional Notes / Special Requirements</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all outline-none resize-none" placeholder="Dietary requirements, special occasions, specific animals you want to see..."></textarea>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <button type="submit" disabled={isSubmitting || needsAuth} className="w-full bg-amber-700 hover:bg-amber-800 disabled:opacity-50 disabled:cursor-not-allowed text-stone-50 py-4 rounded-xl font-medium transition-colors text-lg flex items-center justify-center">
              {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
              {!isSubmitting && <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />}
            </button>
            <p className="text-center text-sm text-stone-500 mt-4">
              No payment is required to submit a request. Our team will verify availability first.
            </p>
          </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
