import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Instagram, Calendar, Users } from 'lucide-react';

export default function FraternitySite() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 shadow-sm bg-[#4B2E83] text-white">
        <h1 className="text-2xl font-bold tracking-wide">UW Independent Fraternity</h1>
        <nav className="space-x-6">
          <a href="#about" className="hover:underline">About</a>
          <a href="#events" className="hover:underline">Events</a>
          <a href="#networking" className="hover:underline">Networking</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 bg-[#F5F5F5]">
        <motion.h2 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold mb-4 text-[#4B2E83]">
          Building Leadership & Community at UW
        </motion.h2>
        <p className="max-w-xl text-lg text-gray-600 mb-8">
          We’re a co-ed independent fraternity and registered student organization at the University of Washington — uniting students through community, networking, and purpose.
        </p>
        <Button className="bg-[#4B2E83] text-white px-6 py-3 rounded-full hover:bg-[#3C246A] transition">Join Us</Button>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-8 max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-semibold text-[#4B2E83] mb-4">About Us</h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          Founded at the University of Washington, we are an inclusive, student-driven community focused on leadership, personal growth, and lifelong friendships. Our members come from diverse academic and cultural backgrounds, brought together by shared values and a commitment to excellence.
        </p>
      </section>

      {/* Events */}
      <section id="events" className="py-20 bg-[#F5F5F5] px-8">
        <h3 className="text-3xl font-semibold text-center text-[#4B2E83] mb-10">Upcoming Events</h3>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[1, 2, 3].map((event) => (
            <Card key={event} className="rounded-2xl shadow-md hover:shadow-lg transition">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-2 text-[#4B2E83]">Event {event}</h4>
                <p className="text-gray-600 mb-4">Description of event {event} goes here. Join us for great experiences and community bonding!</p>
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar size={18} />
                  <span>November {event + 10}, 2025</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Networking */}
      <section id="networking" className="py-20 px-8 max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-semibold text-[#4B2E83] mb-4">Networking & Growth</h3>
        <p className="text-gray-700 text-lg mb-8">
          Connect with alumni, build leadership experience, and explore professional opportunities through our expanding network of UW students and graduates.
        </p>
        <div className="flex justify-center gap-4">
          <Button className="bg-[#B7A57A] text-white hover:bg-[#9C8C64] flex items-center gap-2"><Users size={18}/> Connect</Button>
          <Button className="bg-[#4B2E83] text-white hover:bg-[#3C246A] flex items-center gap-2"><Instagram size={18}/> Instagram</Button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-[#F5F5F5] text-center px-8">
        <h3 className="text-3xl font-semibold text-[#4B2E83] mb-4">Contact Us</h3>
        <p className="text-gray-700 mb-8">Have questions or want to get involved? Reach out anytime!</p>
        <div className="flex justify-center gap-6">
          <a href="mailto:uwindependentfraternity@gmail.com" className="text-[#4B2E83] hover:underline flex items-center gap-2"><Mail size={20}/> Email Us</a>
          <a href="https://instagram.com" className="text-[#4B2E83] hover:underline flex items-center gap-2"><Instagram size={20}/> Instagram</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-600 text-sm border-t">
        © {new Date().getFullYear()} UW Independent Fraternity. All Rights Reserved.
      </footer>
    </div>
  );
}
