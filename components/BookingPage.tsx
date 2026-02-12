
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const BookingPage: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // MOCK API HANDLER (/api/book)
    try {
      // Simulating a real fetch call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Example of the response structure we'd expect from the backend
      const response = {
        success: true,
        message: 'Appointment request received. Our concierge will contact you shortly.',
        data: formData
      };

      console.log('API Response:', response);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear errors when user types
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-brand-dark flex flex-col items-center pb-24">
      {/* Header */}
      <section className="py-20 text-center container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-brand-gold text-xs uppercase tracking-[0.5em] font-bold mb-4">Reservations</h4>
          <h1 className="text-5xl md:text-7xl font-serif text-brand-white mb-6">Secure Your Session</h1>
          <p className="text-brand-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            Fill in your details below. Our reservation team will coordinate with our masters to find the perfect time for your transformation.
          </p>
        </motion.div>
      </section>

      <section className="container mx-auto px-6 max-w-3xl w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-brand-black/40 backdrop-blur-md p-8 md:p-12 border border-brand-white/5 rounded-sm shadow-2xl relative overflow-hidden"
        >
          {/* Status Overlays */}
          <AnimatePresence>
            {submitStatus === 'success' && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 bg-brand-black flex flex-col items-center justify-center text-center p-8"
              >
                <div className="w-16 h-16 rounded-full border-2 border-brand-gold flex items-center justify-center mb-6">
                  <motion.svg 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    className="w-8 h-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </motion.svg>
                </div>
                <h2 className="text-3xl font-serif text-brand-white mb-4">Request Sent Successfully</h2>
                <p className="text-brand-white/60 mb-8 max-w-xs">
                  A concierge member will be in touch with you within 24 hours to confirm your appointment.
                </p>
                <button 
                  onClick={() => setSubmitStatus('idle')}
                  className="text-brand-gold uppercase tracking-widest text-xs font-bold border-b border-brand-gold pb-1"
                >
                  Book another session
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="E.g. Alexander Gold"
                  className={`w-full bg-brand-white/5 border-b ${errors.name ? 'border-red-500' : 'border-brand-white/10'} py-3 px-1 text-brand-white focus:outline-none focus:border-brand-gold transition-colors placeholder:text-brand-white/20`}
                />
                {errors.name && <span className="text-[10px] text-red-500 uppercase tracking-tighter">{errors.name}</span>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@luxury.com"
                  className={`w-full bg-brand-white/5 border-b ${errors.email ? 'border-red-500' : 'border-brand-white/10'} py-3 px-1 text-brand-white focus:outline-none focus:border-brand-gold transition-colors placeholder:text-brand-white/20`}
                />
                {errors.email && <span className="text-[10px] text-red-500 uppercase tracking-tighter">{errors.email}</span>}
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className={`w-full bg-brand-white/5 border-b ${errors.phone ? 'border-red-500' : 'border-brand-white/10'} py-3 px-1 text-brand-white focus:outline-none focus:border-brand-gold transition-colors placeholder:text-brand-white/20`}
              />
              {errors.phone && <span className="text-[10px] text-red-500 uppercase tracking-tighter">{errors.phone}</span>}
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Preferred Service / Message</label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your hair or skin goals..."
                className="w-full bg-brand-white/5 border-b border-brand-white/10 py-3 px-1 text-brand-white focus:outline-none focus:border-brand-gold transition-colors placeholder:text-brand-white/20 resize-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-6">
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full bg-brand-primary text-brand-white py-5 uppercase tracking-[0.3em] font-bold rounded-sm transition-all shadow-xl hover:shadow-brand-primary/20 flex items-center justify-center gap-3 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing Request...
                  </>
                ) : 'Submit Reservation'}
              </motion.button>
              {submitStatus === 'error' && (
                <p className="text-red-500 text-xs text-center mt-4">Something went wrong. Please try again or call us directly.</p>
              )}
            </div>
          </form>
        </motion.div>

        {/* Alternate Contact */}
        <div className="mt-16 text-center space-y-4">
           <p className="text-brand-white/40 text-sm font-light italic">Or reach us directly</p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <a href="tel:+15550004653" className="text-brand-white hover:text-brand-gold transition-colors text-lg">+1 (555) 000-GOLD</a>
              <span className="hidden sm:block w-[1px] h-4 bg-brand-white/10"></span>
              <a href="mailto:book@aurumstudio.com" className="text-brand-white hover:text-brand-gold transition-colors text-lg">book@aurumstudio.com</a>
           </div>
        </div>
      </section>
    </div>
  );
};

export default BookingPage;
