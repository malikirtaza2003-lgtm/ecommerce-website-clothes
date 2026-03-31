import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="bg-zinc-950 min-h-screen pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-light text-zinc-50 mb-4">Get In Touch</h1>
          <p className="text-lg text-zinc-400">We'd love to hear from you. Reach out with any questions or feedback.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="space-y-12">
              <div>
                <h3 className="text-sm font-light tracking-widest text-zinc-50 mb-3">CONTACT</h3>
                <div className="space-y-2 text-zinc-400">
                  <p>Email: hello@fashioncircle.com</p>
                  <p>Phone: +1 (555) 123-4567</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-light tracking-widest text-zinc-50 mb-3">ADDRESS</h3>
                <div className="space-y-2 text-zinc-400">
                  <p>123 Fashion Avenue</p>
                  <p>New York, NY 10001</p>
                  <p>United States</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-light tracking-widest text-zinc-50 mb-3">HOURS</h3>
                <div className="space-y-2 text-zinc-400">
                  <p>Monday - Friday: 10am - 6pm EST</p>
                  <p>Saturday: 11am - 5pm EST</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-light tracking-widest text-zinc-50 mb-3">FOLLOW</h3>
                <div className="flex gap-6">
                  <a href="#" className="text-zinc-400 hover:text-zinc-50 transition">
                    Instagram
                  </a>
                  <a href="#" className="text-zinc-400 hover:text-zinc-50 transition">
                    Twitter
                  </a>
                  <a href="#" className="text-zinc-400 hover:text-zinc-50 transition">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div>
              <label className="block text-sm text-zinc-200 mb-2">NAME</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 text-zinc-50 focus:outline-none focus:border-zinc-50 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-200 mb-2">EMAIL</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 text-zinc-50 focus:outline-none focus:border-zinc-50 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-200 mb-2">SUBJECT</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 text-zinc-50 focus:outline-none focus:border-zinc-50 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-200 mb-2">MESSAGE</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 text-zinc-50 focus:outline-none focus:border-zinc-50 transition resize-none"
                required
              ></textarea>
            </div>

            <motion.button
              type="submit"
              className="w-full px-8 py-4 bg-zinc-50 text-zinc-950 hover:bg-zinc-200 transition-colors text-sm font-light tracking-widest"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              SEND MESSAGE
            </motion.button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
