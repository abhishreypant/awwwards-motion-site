import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

export const Contact = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative min-h-screen bg-black py-32"
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
              Get In Touch
            </p>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              Let's Create
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Something Amazing
              </span>
            </h2>
            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              Ready to elevate your digital presence? We'd love to hear about your project.
            </p>

            <div className="space-y-6">
              {[
                { icon: Mail, text: 'hello@studio.com' },
                { icon: Phone, text: '+1 (555) 123-4567' },
                { icon: MapPin, text: 'New York, NY 10001' },
              ].map((item, index) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4 text-gray-300"
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-lg">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {[
              { name: 'name', label: 'Your Name', type: 'text' },
              { name: 'email', label: 'Your Email', type: 'email' },
            ].map((field) => (
              <div key={field.name} className="relative">
                <motion.label
                  animate={{
                    y: focused === field.name || formState[field.name as keyof typeof formState] ? -24 : 0,
                    scale: focused === field.name || formState[field.name as keyof typeof formState] ? 0.85 : 1,
                    color: focused === field.name ? '#a855f7' : '#9ca3af',
                  }}
                  className="absolute left-0 top-4 text-gray-400 origin-left pointer-events-none transition-colors"
                >
                  {field.label}
                </motion.label>
                <input
                  type={field.type}
                  value={formState[field.name as keyof typeof formState]}
                  onChange={(e) => setFormState({ ...formState, [field.name]: e.target.value })}
                  onFocus={() => setFocused(field.name)}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b-2 border-neutral-800 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  required
                />
              </div>
            ))}

            <div className="relative">
              <motion.label
                animate={{
                  y: focused === 'message' || formState.message ? -24 : 0,
                  scale: focused === 'message' || formState.message ? 0.85 : 1,
                  color: focused === 'message' ? '#a855f7' : '#9ca3af',
                }}
                className="absolute left-0 top-4 text-gray-400 origin-left pointer-events-none transition-colors"
              >
                Your Message
              </motion.label>
              <textarea
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                rows={4}
                className="w-full bg-transparent border-b-2 border-neutral-800 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                required
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              Send Message
              <Send className="w-5 h-5" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
