/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  CheckCircle2, 
  Search, 
  ShieldCheck, 
  Menu, 
  X,
  ArrowRight,
  Mail,
  ExternalLink
} from 'lucide-react';
import { PRACTICE_AREAS, TESTIMONIALS } from './constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <span className={`font-bold text-xl tracking-tight leading-tight transition-colors ${isScrolled ? 'text-dark-slate' : 'text-dark-slate'}`}>
            ΕΥΑΓΓΕΛΙΑ ΧΑΤΖΗΣΥΜΕΩΝΙΔΟΥ
          </span>
          <span className="text-[10px] uppercase tracking-widest text-electric-blue font-semibold">
            ΔΙΚΗΓΟΡΟΣ ΣΕΡΡΩΝ
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {['Αρχική', 'Η Δικηγόρος', 'Τομείς Δικαίου', 'Πλεονεκτήματα', 'Επικοινωνία'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-medium text-slate-600 hover:text-electric-blue transition-colors"
            >
              {item}
            </a>
          ))}
          <a 
            href="tel:2321301688"
            className="bg-electric-blue text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-electric-blue/20"
          >
            2321301688
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {['Αρχική', 'Η Δικηγόρος', 'Τομείς Δικαίου', 'Πλεονεκτήματα', 'Επικοινωνία'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-900"
                >
                  {item}
                </a>
              ))}
              <a 
                href="tel:2321301688"
                className="bg-electric-blue text-white p-4 rounded-xl text-center font-bold"
              >
                ΚΑΛΕΣΤΕ ΤΩΡΑ
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50" id="αρχική">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent -z-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center space-x-2 bg-white px-3 py-1 rounded-full border border-slate-200 text-xs font-bold text-electric-blue mb-6 shadow-sm">
              <ShieldCheck size={14} />
              <span>ΝΟΜΙΚΗ ΥΠΕΡΑΣΠΙΣΗ ΜΕ ΑΠΟΤΕΛΕΣΜΑ</span>
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-dark-slate tracking-tight mb-8 leading-[1.1]">
              Ευαγγελία Χατζησυμεωνίδου: 
              <span className="text-gradient block">Νομική Υπεράσπιση με Ταχύτητα, Γνώση και Πρακτικές Λύσεις</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
              Εξειδικευμένες νομικές λύσεις για σύνθετα ζητήματα στις Σέρρες. 
              Προσεγγίζουμε κάθε υπόθεση με στρατηγικό σχεδιασμό και 
              στόχο την ταχύτερη δυνατή δικαίωση.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:2321301688"
                className="inline-flex items-center justify-center space-x-2 bg-electric-blue text-white px-8 py-4 rounded-2xl text-lg font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-electric-blue/25"
              >
                <span>Βρείτε τη Λύση Τώρα</span>
                <ArrowRight size={20} />
              </a>
              <a 
                href="#τομείς-δικαίου"
                className="inline-flex items-center justify-center space-x-2 bg-white text-dark-slate border border-slate-200 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-slate-50 transition-all shadow-sm"
              >
                Οι Υπηρεσίες μας
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SolutionFinder = () => {
  return (
    <section className="py-24 bg-white" id="η-δικηγόρος">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] bg-slate-100 overflow-hidden shadow-2xl relative">
              {/* Image Placeholder with descriptive overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-dark-slate/5">
                <Scale size={120} className="text-electric-blue/10" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-dark-slate/80 to-transparent text-white">
                <p className="text-2xl font-bold">Ευαγγελία Χατζησυμεωνίδου</p>
                <p className="text-sm opacity-80 uppercase tracking-widest font-semibold">ΔΙΚΗΓΟΡΟΣ ΠΑΡ' ΑΡΕΙΩ ΠΑΓΩ</p>
              </div>
            </div>
            
            {/* Stats Badge */}
            <div className="absolute -right-8 top-12 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 hidden lg:block">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-50 p-3 rounded-2xl">
                  <Star className="text-electric-blue fill-electric-blue" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-black text-dark-slate">5/5</p>
                  <p className="text-xs text-slate-500 font-bold uppercase">Google Rating</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-dark-slate mb-8 leading-tight">
              The <span className="text-electric-blue">Solution Finder</span>: <br />
              Μετατρέπουμε τα εμπόδια σε ευκαιρίες
            </h2>
            <div className="space-y-6 text-lg text-slate-600">
              <p>
                Στο γραφείο μας δεν αναλαμβάνουμε απλώς υποθέσεις, αλλά βρίσκουμε διεξόδους. 
                Η Ευαγγελία Χατζησυμεωνίδου διακρίνεται για την ικανότητά της να αναλύει 
                εις βάθος ακόμα και τα πιο σύνθετα νομικά ζητήματα, παρέχοντας 
                ρεαλιστικές και άμεσα εφαρμόσιμες λύσεις.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {[
                  'Στρατηγική Ανάλυση',
                  'Προληπτική Νομική',
                  'Αποτελεσματική Διαπραγμάτευση',
                  'Δυναμική Εκπροσώπηση'
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-2">
                    <CheckCircle2 className="text-electric-blue" size={20} />
                    <span className="font-semibold text-dark-slate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServicesGrid = () => {
  return (
    <section className="py-24 bg-slate-50" id="τομείς-δικαίου">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-dark-slate mb-4">Εξειδικευμένοι Τομείς Δικαίου</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Καλύπτουμε όλο το φάσμα της νομικής επιστήμης με έμφαση στην ουσιαστική επίλυση των διαφορών σας.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          {PRACTICE_AREAS.map((area, index) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bento-card group flex flex-col justify-between ${
                area.size === 'large' ? 'md:col-span-2' : ''
              } ${area.size === 'medium' ? 'md:col-span-1' : ''}`}
            >
              <div>
                <div className="w-12 h-12 bg-electric-blue/5 rounded-2xl flex items-center justify-center mb-6 border border-electric-blue/10 group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                  <area.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-dark-slate mb-3">{area.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{area.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EfficiencySection = () => {
  return (
    <section className="py-24 bg-dark-slate text-white overflow-hidden relative" id="πλεονεκτήματα">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-electric-blue/10 blur-[120px]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-bold text-electric-blue mb-6">
              <Clock size={14} />
              <span>EFFICIENCY FOCUS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Γρήγορη Διεκπεραίωση. <br />
              <span className="text-blue-400">Χωρίς Καθυστερήσεις.</span>
            </h2>
            <p className="text-lg text-slate-400 mb-12 leading-relaxed">
              Αναγνωρίζουμε ότι ο χρόνος σας είναι πολύτιμος. Γι' αυτό, έχουμε βελτιστοποιήσει τις διαδικασίες μας 
              ώστε να παρέχουμε άμεση νομική κάλυψη και να διεκπεραιώνουμε τις υποθέσεις σας στη μικρότερη δυνατή 
              χρονική διάρκεια, χωρίς εκπτώσεις στην ποιότητα και τη νομική θωράκιση.
            </p>
            
            <div className="space-y-8">
              {[
                { title: 'Άμεση Ανταπόκριση', desc: 'Απαντάμε στα αιτήματά σας εντός των πρώτων 24 ωρών.' },
                { title: 'Ψηφιακή Οργάνωση', desc: 'Σύγχρονα εργαλεία διαχείρισης για μέγιστη ταχύτητα.' },
                { title: 'Σαφή Χρονοδιαγράμματα', desc: 'Γνωρίζετε από την αρχή την πορεία της υπόθεσης.' }
              ].map((item) => (
                <div key={item.title} className="flex space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-electric-blue flex items-center justify-center">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              className="bg-white/5 border border-white/10 p-8 rounded-[2rem] text-center"
            >
              <p className="text-4xl font-black text-electric-blue mb-2">100%</p>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Πελατοκεντρική Προσέγγιση</p>
            </motion.div>
            <motion.div 
              initial={{ y: 40 }}
              whileInView={{ y: 0 }}
              className="bg-white/5 border border-white/10 p-8 rounded-[2rem] text-center translate-y-8"
            >
              <p className="text-4xl font-black text-electric-blue mb-2">24/7</p>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Συνεχής Ενημέρωση</p>
            </motion.div>
            <motion.div 
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              className="bg-white/5 border border-white/10 p-8 rounded-[2rem] text-center"
            >
              <p className="text-4xl font-black text-electric-blue mb-2">10+</p>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Έτη Εμπειρίας</p>
            </motion.div>
            <motion.div 
              initial={{ y: 40 }}
              whileInView={{ y: 0 }}
              className="bg-white/5 border border-white/10 p-8 rounded-[2rem] text-center translate-y-8"
            >
              <div className="flex justify-center mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">5/5 Αστέρια</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-dark-slate mb-4">Τι λένε για εμάς</h2>
          <div className="flex justify-center items-center space-x-2 text-yellow-500 mb-4">
            <Star size={24} fill="currentColor" />
            <span className="text-2xl font-black text-dark-slate">5/5</span>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col"
            >
              <div className="flex space-x-1 mb-6 text-yellow-500">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="italic text-slate-600 mb-8 flex-grow">"{t.text}"</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-electric-blue flex items-center justify-center text-white font-bold">
                  {t.name[0]}
                </div>
                <span className="font-bold text-dark-slate">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-24 bg-slate-50" id="επικοινωνία">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-16 bg-electric-blue text-white">
              <h2 className="text-4xl font-bold mb-8">Στοιχεία Επικοινωνίας</h2>
              <div className="space-y-10">
                <div className="flex items-start space-x-4">
                  <div className="bg-white/10 p-3 rounded-2xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest font-bold opacity-70 mb-1">Διεύθυνση</p>
                    <p className="text-xl font-semibold">Σπετσών 10, Σέρρες</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white/10 p-3 rounded-2xl">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest font-bold opacity-70 mb-1">Τηλέφωνο</p>
                    <a href="tel:2321301688" className="text-2xl font-bold hover:underline">2321301688</a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white/10 p-3 rounded-2xl">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest font-bold opacity-70 mb-1">Ωράριο Λειτουργίας</p>
                    <p className="text-lg font-semibold italic">Δευτέρα - Παρασκευή</p>
                    <p className="text-lg font-medium">Πρωί & Απόγευμα (Κατόπιν Ραντεβού)</p>
                  </div>
                </div>
              </div>

              {/* Social/Trust Buttons */}
              <div className="mt-16 flex flex-wrap gap-4">
                <a href="#" className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl transition-all">
                  <Mail size={24} />
                </a>
                <a href="#" className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl transition-all">
                  <ExternalLink size={24} />
                </a>
              </div>
            </div>

            <div className="p-8 md:p-16 flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-dark-slate mb-6">Βρείτε τη Λύση στο Νομικό σας Θέμα</h3>
              <p className="text-slate-500 mb-10 text-lg">
                Είμαστε εδώ για να σας ακούσουμε και να προσφέρουμε την καλύτερη δυνατή νομική καθοδήγηση. 
                Καλέστε μας απευθείας για να προγραμματίσετε το ραντεβού σας.
              </p>
              
              <div className="space-y-4">
                <a 
                  href="tel:2321301688" 
                  className="flex items-center justify-center space-x-3 w-full bg-electric-blue text-white p-6 rounded-2xl text-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-electric-blue/20"
                >
                  <Phone size={24} />
                  <span>ΚΑΛΕΣΤΕ ΤΩΡΑ</span>
                </a>
                <p className="text-center text-sm text-slate-400 font-medium">
                  Αποκριση εντός 24 ωρών
                </p>
              </div>

              {/* Minimal Map Mockup */}
              <div className="mt-12 h-48 bg-slate-100 rounded-3xl border border-slate-200 flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://www.google.com/maps/vt/pb=!1m4!1m3!1i14!2i9241!3i6189!2m3!1e0!2sm!3i667087814!3m8!2sel!3sGR!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!5f2!23i1301875')] opacity-50 contrast-125 grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="relative z-10 flex flex-col items-center">
                  <MapPin size={40} className="text-electric-blue drop-shadow-lg animate-bounce" />
                  <span className="mt-2 bg-white px-4 py-1.5 rounded-full text-xs font-bold text-dark-slate shadow-lg border border-slate-100">
                    Σπετσών 10, Σέρρες
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div>
            <span className="font-bold text-lg text-dark-slate">ΕΥΑΓΓΕΛΙΑ ΧΑΤΖΗΣΥΜΕΩΝΙΔΟΥ</span>
            <span className="block text-xs uppercase tracking-widest text-electric-blue font-bold">ΔΙΚΗΓΟΡΟΣ ΣΕΡΡΩΝ • ΣΠΕΤΣΩΝ 10</span>
          </div>
          
          <div className="flex space-x-8 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-electric-blue transition-colors">Πολιτική Απορρήτου</a>
            <a href="#" className="hover:text-electric-blue transition-colors">Όροι Χρήσης</a>
          </div>

          <div className="text-sm text-slate-400">
            © {new Date().getFullYear()} • Handcrafted with Precision
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-electric-blue/10 selection:text-electric-blue">
      <Navbar />
      <main>
        <Hero />
        <SolutionFinder />
        <ServicesGrid />
        <EfficiencySection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

