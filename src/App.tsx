import React, { useState, useMemo } from 'react';
import { 
  Moon, 
  Clock, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  History, 
  RefreshCw, 
  BatteryCharging, 
  Mail,
  Menu,
  X,
  Info
} from 'lucide-react';
import { format, addMinutes, subMinutes, parse, isValid } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---
type Screen = 'home' | 'faq' | 'contact' | 'about';

interface SleepTime {
  time: Date;
  cycles: number;
  duration: string;
}

// --- Components ---

const Header = ({ currentScreen, setScreen }: { currentScreen: Screen, setScreen: (s: Screen) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Sleep Calculator' },
    { id: 'about', label: 'About' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="w-full max-w-5xl px-4 sm:px-10 py-3 z-50">
      <div className="flex items-center justify-between whitespace-nowrap border-b border-white/10 py-3">
        <div 
          className="flex items-center gap-4 text-white cursor-pointer"
          onClick={() => setScreen('home')}
        >
          <div className="size-6 text-[#3713ec]">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"></path>
            </svg>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Sleep Calculator</h2>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setScreen(item.id as Screen)}
              className={cn(
                "text-sm font-medium leading-normal transition-colors",
                currentScreen === item.id ? "text-white" : "text-white/60 hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setScreen('home')}
            className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-xl h-10 px-4 bg-[#3713ec] text-white text-sm font-bold hover:bg-[#3713ec]/90 transition-colors"
          >
            Go to Calculator
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 right-0 top-16 bg-[#131022] border-b border-white/10 p-6 flex flex-col gap-4 md:hidden z-40"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setScreen(item.id as Screen);
                  setIsMenuOpen(false);
                }}
                className={cn(
                  "text-left text-lg font-medium py-2",
                  currentScreen === item.id ? "text-white" : "text-white/60"
                )}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <footer className="w-full max-w-5xl px-4 sm:px-10 py-6 mt-auto">
    <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
      <p className="text-sm text-white/40">© 2024 Sleep Calculator. All rights reserved.</p>
      <div className="flex items-center gap-6">
        <button onClick={() => setScreen('home')} className="text-sm text-white/60 hover:text-white">Home</button>
        <button onClick={() => setScreen('about')} className="text-sm text-white/60 hover:text-white">About</button>
        <button onClick={() => setScreen('faq')} className="text-sm text-white/60 hover:text-white">FAQ</button>
        <button onClick={() => setScreen('contact')} className="text-sm text-white/60 hover:text-white">Contact</button>
      </div>
    </div>
  </footer>
);

const Accordion = ({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full cursor-pointer items-center justify-between p-4 text-left"
      >
        <span className="font-medium text-white">{title}</span>
        <span className={cn("transition-transform duration-300", isOpen && "rotate-180")}>
          <ChevronDown className="text-white/60" size={20} />
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 pb-4 text-white/60 text-sm leading-relaxed"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Screens ---

const HomeScreen = () => {
  const [mode, setMode] = useState<'go-to-bed' | 'wake-up'>('go-to-bed');
  const [timeInput, setTimeInput] = useState(format(new Date(), 'hh:mm a'));
  const [results, setResults] = useState<SleepTime[] | null>(null);

  const calculate = () => {
    let baseTime: Date;
    try {
      baseTime = parse(timeInput, 'hh:mm a', new Date());
      if (!isValid(baseTime)) throw new Error();
    } catch {
      // Fallback or alert
      return;
    }

    const cycles = [6, 5, 4, 3, 2, 1];
    const newResults: SleepTime[] = cycles.map(c => {
      const totalMinutes = c * 90;
      let targetTime: Date;
      
      if (mode === 'go-to-bed') {
        // If I go to bed at X, I should wake up at...
        // Add 15 mins to fall asleep
        targetTime = addMinutes(baseTime, totalMinutes + 15);
      } else {
        // If I want to wake up at X, I should go to bed at...
        // Subtract 15 mins to fall asleep
        targetTime = subMinutes(baseTime, totalMinutes + 15);
      }

      return {
        time: targetTime,
        cycles: c,
        duration: `${c * 1.5}h sleep`
      };
    });

    setResults(newResults);
  };

  const reset = () => {
    setResults(null);
    setTimeInput(format(new Date(), 'hh:mm a'));
  };

  return (
    <div className="flex flex-col items-center gap-12 text-center w-full max-w-3xl">
      <div className="flex flex-col gap-3">
        <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl">
          Optimize Your Sleep Cycles.
        </h1>
        <p className="text-white/60 text-base font-normal leading-normal md:text-lg">
          Discover the best times to wake up or go to bed for a refreshing morning.
        </p>
      </div>

      {/* Calculator Card */}
      <div className="flex w-full flex-col gap-6 rounded-xl bg-white/5 p-6 sm:p-8">
        <div className="flex h-10 w-full items-center justify-center rounded-xl bg-black/20 p-1">
          <button 
            onClick={() => setMode('go-to-bed')}
            className={cn(
              "flex h-full flex-1 items-center justify-center rounded-lg px-2 text-sm font-medium transition-all",
              mode === 'go-to-bed' ? "bg-[#131022] text-white" : "text-white/60 hover:text-white"
            )}
          >
            If you go to bed at...
          </button>
          <button 
            onClick={() => setMode('wake-up')}
            className={cn(
              "flex h-full flex-1 items-center justify-center rounded-lg px-2 text-sm font-medium transition-all",
              mode === 'wake-up' ? "bg-[#131022] text-white" : "text-white/60 hover:text-white"
            )}
          >
            If you want to wake up at...
          </button>
        </div>

        <div className="flex w-full flex-col text-left gap-2">
          <label className="text-white text-base font-medium">Select a time</label>
          <div className="flex w-full items-stretch rounded-xl bg-black/20 overflow-hidden focus-within:ring-2 focus-within:ring-[#3713ec]">
            <input 
              type="text"
              value={timeInput}
              onChange={(e) => setTimeInput(e.target.value)}
              className="flex-1 bg-transparent p-4 text-white placeholder:text-white/40 outline-none"
              placeholder="11:00 PM"
            />
            <div className="flex items-center justify-center pr-4 text-white/40">
              <Clock size={20} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button 
            onClick={calculate}
            className="flex h-12 flex-1 items-center justify-center rounded-xl bg-[#3713ec] text-white font-bold hover:bg-[#3713ec]/90 transition-colors"
          >
            Calculate
          </button>
          <button 
            onClick={reset}
            className="flex h-12 flex-1 items-center justify-center rounded-xl bg-white/5 text-white font-bold hover:bg-white/10 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Results */}
      {results && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex w-full flex-col gap-6 rounded-xl bg-white/5 p-6 text-left sm:p-8"
        >
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-bold text-white">
              {mode === 'go-to-bed' ? 'Optimal Wake-up Times' : 'Optimal Bedtimes'}
            </h3>
            <p className="text-white/60">For the best rest, try {mode === 'go-to-bed' ? 'waking up' : 'going to bed'} at one of these times:</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {results.map((res, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center gap-2 rounded-xl bg-black/20 p-4 border border-white/5">
                <p className="text-2xl font-bold text-white">{format(res.time, 'h:mm a')}</p>
                <p className="text-sm text-[#3713ec] font-medium">{res.cycles} cycles ({res.duration})</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Tips */}
      <div className="flex w-full flex-col gap-6 rounded-xl bg-white/5 p-6 text-left sm:p-8">
        <h3 className="text-2xl font-bold text-white">Quick Tips for Better Sleep</h3>
        <div className="space-y-4">
          <Accordion title="Limit Blue Light Exposure">
            Avoid screens like phones, tablets, and TVs at least an hour before bed. The blue light can disrupt your body's natural sleep-wake cycle.
          </Accordion>
          <Accordion title="Create a Relaxing Routine">
            Establish a consistent pre-sleep ritual, such as reading a book, taking a warm bath, or listening to calming music to signal to your body it's time to wind down.
          </Accordion>
          <Accordion title="Mind Your Diet">
            Avoid large meals, caffeine, and alcohol close to bedtime. These can interfere with sleep quality and make it harder to fall asleep.
          </Accordion>
        </div>
      </div>
    </div>
  );
};

const FAQScreen = () => {
  const [search, setSearch] = useState('');
  
  const faqs = [
    {
      q: "What is a sleep cycle?",
      a: "A sleep cycle is the progression through the different stages of sleep, from light sleep to deep sleep and REM (Rapid Eye Movement) sleep. A complete sleep cycle typically lasts about 90 minutes. Waking up at the end of a cycle, rather than in the middle of one, can help you feel more refreshed and less groggy."
    },
    {
      q: "How do I use the sleep calculator?",
      a: "Simply input the time you need to wake up, and our calculator will suggest the best times to go to sleep. It calculates backwards in 90-minute cycles, adding an average of 15 minutes it takes most people to fall asleep. You can also calculate wake-up times if you plan to sleep now."
    },
    {
      q: "Why is REM sleep important?",
      a: "REM sleep is crucial for cognitive functions like memory consolidation, learning, and creativity. It's the stage where most dreaming occurs. Getting enough REM sleep is associated with better mood regulation and problem-solving skills."
    },
    {
      q: "How long does it take to fall asleep?",
      a: "On average, it takes about 10-20 minutes for a healthy adult to fall asleep. This is known as sleep latency. Our calculator accounts for a 15-minute average, but you should adjust your bedtime if you know it takes you longer or shorter to fall asleep."
    },
    {
      q: "Can I wake up in the middle of a sleep cycle?",
      a: "You can, but it's not ideal. Waking up mid-cycle, especially during deep sleep, can cause sleep inertia—that groggy, disoriented feeling. The goal of this calculator is to help you wake up between cycles, when your body is in a lighter stage of sleep, to feel more alert."
    }
  ];

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(search.toLowerCase()) || 
    f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8 w-full max-w-3xl">
      <div className="flex flex-col gap-3 text-center items-center">
        <h1 className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">Frequently Asked Questions</h1>
        <p className="text-[#9b92c9] text-base font-normal leading-normal max-w-lg">Find answers to common questions about sleep cycles and how to use our calculator.</p>
      </div>

      <div className="px-4 py-3">
        <div className="flex w-full max-w-2xl mx-auto rounded-xl bg-[#292348] shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-[#3713ec]">
          <div className="text-[#9b92c9] flex items-center justify-center pl-4">
            <Search size={20} />
          </div>
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent p-4 text-white placeholder:text-[#9b92c9] outline-none"
            placeholder="Search questions..."
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {filteredFaqs.map((faq, idx) => (
          <Accordion key={idx} title={faq.q} defaultOpen={idx === 0}>
            {faq.a}
          </Accordion>
        ))}
      </div>
    </div>
  );
};

const ContactScreen = () => {
  return (
    <div className="w-full max-w-2xl">
      <div className="bg-[#1e1933]/80 backdrop-blur-sm rounded-xl shadow-2xl p-8 sm:p-12 space-y-8 border border-white/5">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em] text-white">Get in Touch</h1>
          <p className="mt-3 text-base sm:text-lg font-normal leading-normal text-[#9b92c9]">We'd love to hear from you. Send us a message using the form below.</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-base font-medium text-white">Name</label>
              <input 
                type="text"
                className="w-full rounded-lg border border-[#3b3267] bg-[#141122] p-4 text-white placeholder:text-[#9b92c9] focus:border-[#3713ec] outline-none"
                placeholder="Enter your name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-base font-medium text-white">Email Address</label>
              <input 
                type="email"
                className="w-full rounded-lg border border-[#3b3267] bg-[#141122] p-4 text-white placeholder:text-[#9b92c9] focus:border-[#3713ec] outline-none"
                placeholder="Enter your email address"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-base font-medium text-white">Subject</label>
            <input 
              type="text"
              className="w-full rounded-lg border border-[#3b3267] bg-[#141122] p-4 text-white placeholder:text-[#9b92c9] focus:border-[#3713ec] outline-none"
              placeholder="e.g., Feedback, Question, Bug Report"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-base font-medium text-white">Your Message</label>
            <textarea 
              className="w-full rounded-lg border border-[#3b3267] bg-[#141122] p-4 text-white placeholder:text-[#9b92c9] focus:border-[#3713ec] outline-none min-h-[150px]"
              placeholder="How can we help?"
            />
          </div>
          <button className="w-full h-14 bg-[#3713ec] text-white font-bold rounded-lg hover:bg-[#3713ec]/90 transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

const AboutScreen = () => {
  const cards = [
    {
      icon: <Moon className="text-[#3713ec]" size={32} />,
      title: "What is a Sleep Cycle?",
      desc: "Each sleep cycle lasts about 90 minutes and consists of several stages, including light, deep, and REM sleep."
    },
    {
      icon: <History className="text-[#3713ec]" size={32} />,
      title: "Time to Fall Asleep",
      desc: "On average, it takes about 14 minutes for a person to fall asleep. Our calculator automatically adds this to your bedtime."
    },
    {
      icon: <RefreshCw className="text-[#3713ec]" size={32} />,
      title: "How Many Cycles?",
      desc: "Waking up at the end of a cycle, rather than in the middle, helps you feel more refreshed and less groggy."
    },
    {
      icon: <BatteryCharging className="text-[#3713ec]" size={32} />,
      title: "Optimal Rest",
      desc: "For a full night's rest, we recommend aiming for 4 to 6 complete sleep cycles, which equals 6 to 9 hours of sleep."
    }
  ];

  return (
    <div className="flex flex-col gap-12 w-full max-w-4xl">
      <div className="flex flex-col gap-3 text-center items-center">
        <h1 className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">Understanding Your Sleep Cycles</h1>
        <p className="text-[#9b92c9] text-base sm:text-lg font-normal leading-normal max-w-2xl">
          Learn how to optimize your sleep for better mornings by understanding the natural rhythms of your body.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="flex flex-col gap-4 rounded-xl border border-[#3b3267] bg-[#1e1933] p-8 hover:border-[#3713ec]/50 transition-colors">
            {card.icon}
            <div className="flex flex-col gap-2">
              <h2 className="text-white text-xl font-bold leading-tight">{card.title}</h2>
              <p className="text-[#9b92c9] text-sm font-normal leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');

  return (
    <div className="min-h-screen bg-[#131022] font-['Manrope',sans-serif] flex flex-col items-center overflow-x-hidden selection:bg-[#3713ec] selection:text-white">
      <Header currentScreen={screen} setScreen={setScreen} />
      
      <main className="flex-1 w-full flex flex-col items-center px-4 py-10 sm:px-10 sm:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full flex flex-col items-center"
          >
            {screen === 'home' && <HomeScreen />}
            {screen === 'faq' && <FAQScreen />}
            {screen === 'contact' && <ContactScreen />}
            {screen === 'about' && <AboutScreen />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setScreen={setScreen} />
    </div>
  );
}
