import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X, Search, ChevronDown, Star, Phone, Mail, MapPin, ArrowRight, Share2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Page = 'home' | 'products' | 'about' | 'contact' | 'privacy';

interface Product {
  id: string;
  name: string;
  price: string;
  rating: number;
  reviews: number;
  img: string;
  desc: string;
  tag: string;
}

interface CartItem extends Product {
  quantity: number;
}

// --- Constants & Images (using hotlinks from user request) ---
const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZmbCDea2meNHLndiLt3_B2VaxnVU7npcWV26-AezKDxY2U-RCNS5prCMdtQLG5pf4Y2yjbl86RMsr3TbByL-HyySnrojEWk-wdUiyJWL22uHkLSx4W514ds_wO8_GAal_vRw0Vnpu8QB4msRYzQKjKIZMFh_HgYIEr7CQhIPwpnPdrpvC5jt7d7d1HrAoGEA2O_I1pDmi1zyVB3G5ZUB9beN0R-sx7HZoCGMH0DvFcibZ16kk6G5FpsrSsIrosFoyrBZiR-ERvN0",
  aboutHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDgysxUk_BeYtxZhmGZZuTvDHsqql1d53VN8W0rU-snr8iiHm4K-lH3FSVtKAibWSENFG71LDDMNWL91JxMFz2xSjOC4YFmb_wrju3ffNsi2h0rPllususxOqL2Jeb_HHdWsp-IIbwGftYQY-e2d9SreQ6Re0K7Z4bK1VvhZGBNE5vXFkqFx-bw-qmbVPQ2Aeb1yUVQNSJ_uQmXbmCBSnQW4Rt-0ueM9PjaiGUdHIgohKEuhJMuKq-HXt0Dm87CX565RUObH4ngwY",
  saffron: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAZUz3a6196ehDVyWgbyYjvTTWeFAJgVX31fjhszLaJtffdE423_Rfarv-S7avMf-yrB2yoU5B6vFpfib2RYIp72EWp15cfElVIWKfvxJBgwabF28-uc9DuHXfRznHoZeI-dTI0H8TWldDZVM8qlBuQ0J2xZbI9rzLSa08Ii_Fm25sFZw9Q73zdnZbWtGqjssZ0qtIGyYuiKi1Xzp1ztk1FQdy-xBVfurbzK-qbv9j7x9NZONAWWCcQsyYFQpWwzlX6Da9t6-YE68",
  betelLeaf: "https://lh3.googleusercontent.com/aida-public/AB6AXuBI23kT5HB2DjHqwXmRObAfN0oOHU2DXt8NMPK3yHxOWjY3WfjYr7OHO3Ez9eaKV4PpdmUUQZb5oKuSeHohlo8vm5gM6zlg_1PUvDSdy8wyyO3uvQWntdkbw3opSECG7VcSBBqUoLTM2Us2l65SjGH-MYcOC8Ob-dOnpAJvaluMtN1WTr4qJGhVPqQYwda0Ds13P2v1ke-gi5CEd3LlTokZmJuLKhZxDDMfNPEvcBmDK7rBLd5eiWMOj5PV-ii5FLwurDvdF-T9TpQ",
  silverFoil: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4Mniu8QjEC_OI_-lp-EnO4vhxuxTRDOaPa6WLIA8CMQ-LQWHNcBfM6NIMWDpYyZPku1FYsQ6jx_n7mdI9he4Py9Df0aDRfzoI8W2fZvWriV5trZhPtkkdv3A3MJmwP6zFGD9k9m8IOqb3F72ofq-d3FHE2vsFCSJdb9WsNyngMak7JlLPBwnOF6K84xvu9BIDpIbFWC8gUMS0GRP6hasSUAiNo6CntIZw_tXv7CQeCjvkI_7Az2o-gR0OExo7f5X6x58-IlQ4fEY",
  maharaja: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9h-FxobgBTmvM7wtC4YH3IXy6QiMvafvTRvynCKY0pEJv4OgLFmARVMvDmYAxatYR1C8ktAhNMbhUjAqTNgFX4v_kd4m6eZWro1SauE11KDPo_bP7WDPv9uK4CVM-pc_RJws35SO3WQBxWvCgWhkfpV84IhCl6o6bNpq8OT6JVJKfSScyRLAAGvxYDr5TlHmMiRn2T6-D3xQsNzVicmtoeYBES7BAjIsSkH-LoxNyaHS0LUWQgIm-X1C4aH5Tf0VlwBoum-1pbh4",
  darkEmpress: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbCZiewW2KS6udcYIcFrjAic9Kh1VNP-eFqOBx-2EBWdv10dO8sjviwoEVzbYdqEd8yAxWo0_7pZheObdtklxjf2oD03A_a2IFqbpufdVS3XhU_c817wbp4jEx4zwk9_-Udr5TfQPw9mQOz9jUNWRocaSbd-r8opBcHEwTbhPG4lZVLdQtH85WuNgno7RvBFDeq2I_SpZXbkEpH7AmvuD4GSTsg-TdoP90goOwD2hAgdqGY85WK8f0rrLSG5CwaiDV88d6E9kpnNI",
  royalGulkand: "https://lh3.googleusercontent.com/aida-public/AB6AXuBR06kp4qUl4pYKJw4wp38YyIs8YQNboDPKzjtWAng4LXqPuw7eDbBLwlsA0CNnWMewm4FjraggYTsEs_pviB434Q38ntENHN2bHiA8Ez6vPRYD8kmwaCECJlF7bzYXcQFiTbrHnSYpx8QjGOH7nvd3Ks0R5W9jT7BpmWC5tPzSR6EpMGmQ_34Bfdx6_BhA-8IZ6ZaULMnCpn_IkyzGWZStL2uRAV_qwwd_Qmw5qE_IIfPTPgU-2VVjbv-gfTSOFkjbtsXdG7lr8nM",
  ingredientsRound: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtk0EsYtlSQqUJYmDWawaWTKuTGIIKPO52UH59IRAQyY8PHMGCfhMjyLB59qXD-wsufiUP1a0panV_VmB-j7wkk7ROeRN410LVOdyIWWZw6lziLwK1eZdrs2V26NKoqWVp8xFtObUQ6xpjTHdEWmIbxBsQ9f2vdz7fvZTRnHHoWzKwV4MoDatoPxU88s0eA2vcR7vknsEV5KNwyrctJgG8gjpUaI2FEi6zVm7PD0nP1wR2jWn2gtV8XKCL_g0Srqd6h7P5g2gcWGo",
  map: "https://lh3.googleusercontent.com/aida-public/AB6AXuA65sjog36OjFmhwkKgX4DiL1XHxWHBcYT5ywwhR4lgOnF39B3getnoUtndrYsgfE64pfeLQu_WqGZlhlodQZS1nPvzAtd7dTrybcGXJHj9-oHNtZD3VgKAdfPgx10_f8EHc1mdjYk5Q6Shv1IT-Dbfq1rdQqOq3EzEtHkPEkeqIS3mCLXlIJbGM80xsslnU3ckPaUOjHzEZ2EEe-V6I1g20Q7e71oltgfkTi_udJpeC2EyQAotmX3wlyJ8_matcMaig22W9ncJF18",
  hands: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdJNMHZLwHSgM_J3OSOaci5PWDJ3QdssR63qjWedAoOFKpwlQBF6cugKP_O2QgJoj8LL5ogMviGR4_EjzFtIdpAzjogWV5Pz8fodDSSVfhOffoVqWp8ZlVfLBeoChsStP2ooMDNA52WcKNHD-EDhl22DIWZFtqUSbEQyw7NZzyGm_1llZ8zIGRf0mjJF4ycP9E0EOqleVHKDVyD3m0CaT6ifxPbVu7NtES47E-W8hZVu8LNLjExSJB5m5hK2beJyEI25l26ALhebU",
  membershipBox: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9jRHAHCvZC7yy7le5kuQfQqvTHzXxIfAgqtbDAtM1V7Q2gBJ3OHnqJtrrRNUcPydIwMdoekEXt_Ew9DdVf7oifkmz_Z4zKpUyT2zLchaha9-CORPwQKTBACpDZfkqYLvER8eVOL6a00vKP4MWl6JwMaPds7oFVsNVCLF90NMDGh5FX4zmKKVIdWE3ROFpvgjno44hwnzKniLDS50gZaUqVcmohf4dc5NcpNtokILkKgBlC0RIbSSYnKB98e22Yv2efmzUkw8ZzU4",
  giftBox: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdSEaMJ1eLjULFXPcyRsSErcrxE42TWcQcrW6-bguwIS63ptITMftpx3WCN9ajVIpeexHolMUrJehE9_DmT-y-WWKheBP-G4In0apXQDP438IkULdeNXj3lnoo-QxpL6Qf6vNdwP_JJ2scfMagYBmSag3jYgtaD4jGXoxcoDzogbvXV6IyCeMKQ97hjhHvKW6ZZyFjyIqUomsFm4YjaCwepJr8DNnFW1HB9T_IEo8wthL0y446idixlNNWBu2_mz1j0bslVYkU-tc",
  testimonial1: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJSSgxXmrKHhl9eLlugp-4etaqI_cOsb5vmu_9rk-ACZCY53hfYnkplGs3TTW33ZUzk1l1IT4WmMhtZsM6I1BdJNnYOOEys3yYJe9Hk1gmGNiYahAWGN5uDhqfH8cCx8A0Z7qbAAe_unTEbBRfOoM4-7obwgdJSFjWuvkSBk_UUXJ9we0qImm8LPqXJ0hqtralyqiVAoSCDQpYFEGDi0lc95VApOoPJNp7-ae0Oy7wtwEoJ4BPUVlplqC3G3yE9QTalkIAFMnpSIY",
  testimonial2: "https://lh3.googleusercontent.com/aida-public/AB6AXuBofqkaA6vJbfTrPBtV0JeCCuSqPd2wlzsmnT5xUiRuXZftUOr8majm4FkGKeZ9K10aSRh-0ori1zr77bVfdFPTU2wp3PuGXjX-FMr544_INhxmFm2EO7R8FHYPuAiE8Ps0x7qmFFtN8jRRm62blr3nYpCllIJYC5ugOt_VsDNmo2R8UBikYlNqOBD3YUwyFxEYfALY9dpTa3awn6xBBJMC_EJs5iwggJONeyqB-t0S2qYH39h1e8nTqz9fh7fwd3kqphm7F2OL7Ng",
  testimonial3: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7H7SR_VOKpYfIlCtPrpRFWT0xNQUy54bh2js02zLlYkErL4qG3SGNKVXUCykW5G7Bmaqj7M3bXLoYFDwkQL_-Gni9KdjBisM8emmi0eUgy1CslKSSSXo_x5GAGi2xr3PlQnPtuFqKKBjwcTimzU46fkG9ydPdnxtisAWf6Hm-iyUl6ctRCrGK1CnfB1h2r9KoI8JXbBFvEI561tTcpRjwavcCqXrMWP6RIn5A8pQ5oFhQ4NcROa3V8cUOcnhpiNtF6DaXGdbEyQ4"
};

// --- Components ---

const Navbar = ({ activePage, setPage, openCart, cartCount }: { activePage: Page, setPage: (p: Page) => void, openCart: () => void, cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-matte-black/90 backdrop-blur-xl border-royal-gold/20 py-4 px-4 md:px-8' : 'bg-transparent border-transparent py-6 px-4 md:px-margin-desktop'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="font-serif text-2xl md:text-3xl font-bold text-royal-gold drop-shadow-sm cursor-pointer" onClick={() => setPage('home')}>HOP</div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex gap-stack-lg items-center">
          {navLinks.map((p) => (
            <button
              key={p.id}
              onClick={() => setPage(p.id as Page)}
              className={`font-sans text-sm tracking-widest uppercase transition-colors duration-300 ${activePage === p.id ? 'text-royal-gold border-b border-royal-gold pb-1' : 'text-ivory-highlight/70 hover:text-royal-gold'}`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-stack-md">
          <div className={`relative flex items-center transition-all duration-300 ${isSearchOpen ? 'w-32 md:w-64' : 'w-0 overflow-hidden'}`}>
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-matte-black/50 border border-royal-gold/30 text-ivory-highlight text-xs py-2 px-3 rounded-full w-full focus:outline-none focus:border-royal-gold"
            />
          </div>
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="text-royal-gold hover:bg-royal-gold/10 p-2 rounded-full transition-all"
          >
            {isSearchOpen ? <X size={18} /> : <Search size={20} />}
          </button>
          <button onClick={openCart} className="text-royal-gold hover:bg-royal-gold/10 p-2 rounded-full transition-all relative">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-royal-gold text-matte-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button className="hidden md:block text-royal-gold hover:bg-royal-gold/10 p-2 rounded-full transition-all">
            <User size={20} />
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-royal-gold p-2 hover:bg-royal-gold/10 rounded-full"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-matte-black/95 backdrop-blur-2xl border-t border-royal-gold/10 mt-4 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setPage(p.id as Page);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`font-serif text-2xl tracking-widest uppercase transition-colors duration-300 text-left ${activePage === p.id ? 'text-royal-gold' : 'text-ivory-highlight/70'}`}
                >
                  {p.label}
                </button>
              ))}
              <div className="h-px bg-royal-gold/10 w-full my-2" />
              <button className="flex items-center gap-4 text-royal-gold font-sans text-sm tracking-widest uppercase">
                <User size={20} /> Account
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Dropdown / Results */}
      <AnimatePresence>
        {isSearchOpen && searchQuery.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full bg-matte-black/95 backdrop-blur-2xl border-b border-royal-gold/20 p-6 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto">
              <p className="text-[10px] text-royal-gold/60 uppercase tracking-widest mb-4">Results for "{searchQuery}"</p>
              <div className="flex gap-4 overflow-x-auto pb-2">
                <p className="text-ivory-highlight/50 text-sm italic">Press products page to see all results...</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CartSlideout = ({ isOpen, close, cart, updateQuantity, removeFromCart }: { 
  isOpen: boolean, 
  close: () => void, 
  cart: CartItem[], 
  updateQuantity: (id: string, delta: number) => void,
  removeFromCart: (id: string) => void
}) => {
  const total = cart.reduce((acc, item) => acc + (parseInt(item.price.replace(',', '')) * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-matte-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-[450px] bg-matte-black border-l border-glass-border z-[70] flex flex-col shadow-2xl"
          >
            <div className="p-stack-lg border-b border-royal-gold/10 flex justify-between items-center">
              <div>
                <h3 className="font-serif text-2xl text-royal-gold uppercase tracking-widest mb-1">Your Selection</h3>
                <p className="text-[10px] text-ivory-highlight/40 uppercase tracking-widest">{cart.length} ITEMS RESERVED</p>
              </div>
              <button onClick={close} className="text-ivory-highlight hover:text-royal-gold transition-colors p-2 hover:bg-royal-gold/10 rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-stack-lg hide-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <motion.div 
                     animate={{ y: [0, -10, 0] }}
                     transition={{ repeat: Infinity, duration: 4 }}
                  >
                    <ShoppingCart size={64} className="text-royal-gold/20 mb-stack-md" />
                  </motion.div>
                  <p className="text-ivory-highlight/50 font-sans mb-stack-lg">Your royal cart is currently empty.</p>
                  <button onClick={close} className="px-8 py-3 bg-transparent border border-royal-gold text-royal-gold font-sans text-xs tracking-widest uppercase hover:bg-royal-gold hover:text-matte-black transition-all">
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <div className="space-y-stack-lg">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="w-24 h-24 bg-emerald-deep/20 overflow-hidden border border-royal-gold/10">
                        <img src={item.img} className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0" alt={item.name} />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-serif text-lg text-ivory-highlight">{item.name}</h4>
                            <p className="text-[10px] text-royal-gold/60 uppercase tracking-widest">Handcrafted</p>
                          </div>
                          <span className="font-serif text-royal-gold">₹{item.price}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center border border-royal-gold/20 rounded-none overflow-hidden">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="px-2 text-royal-gold hover:bg-royal-gold/10 transition-colors"
                            >-</button>
                            <span className="px-3 border-x border-royal-gold/10 text-xs text-ivory-highlight">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="px-2 text-royal-gold hover:bg-royal-gold/10 transition-colors"
                            >+</button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-[10px] text-ivory-highlight/30 hover:text-red-400 uppercase tracking-widest transition-colors"
                          >Remove</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-stack-lg border-t border-royal-gold/10 bg-matte-black/50 backdrop-blur-md">
                <div className="flex justify-between items-end mb-stack-lg">
                  <span className="text-ivory-highlight/50 font-sans text-xs uppercase tracking-widest">Subtotal</span>
                  <span className="font-serif text-3xl text-royal-gold">₹{total.toLocaleString()}</span>
                </div>
                <button className="w-full py-5 bg-royal-gold text-matte-black font-sans text-xs tracking-[0.3em] font-bold hover:bg-ivory-highlight transition-all duration-500 shadow-[0_10px_20px_-10px_rgba(221,179,89,0.5)]">
                  PROCEED TO CHECKOUT
                </button>
                <button onClick={close} className="w-full mt-4 text-[10px] text-ivory-highlight/40 hover:text-royal-gold uppercase tracking-[0.2em] transition-colors">
                  Continue Browsing
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => (
  <footer className="bg-matte-black border-t border-glass-border py-section-padding">
    <div className="max-w-7xl mx-auto px-4 md:px-margin-desktop">
      <div className="flex flex-col md:flex-row justify-between items-center gap-gutter border-b border-glass-border/30 pb-12 mb-12">
        <div className="text-center md:text-left mb-8 md:mb-0">
          <div className="font-serif text-3xl text-royal-gold tracking-widest mb-2 font-bold cursor-pointer" onClick={() => setPage('home')}>HOP</div>
          <p className="font-sans text-xs text-ivory-highlight/50 tracking-widest uppercase">Handcrafted for the Elite.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 md:gap-stack-lg mb-8 md:mb-0">
          {[
            { id: 'privacy', label: 'Privacy Policy' },
            { id: 'home', label: 'Terms of Service' },
            { id: 'home', label: 'Shipping Info' },
            { id: 'home', label: 'Bulk Orders' }
          ].map(link => (
            <button 
              key={link.label} 
              onClick={() => setPage(link.id as Page)}
              className="font-sans text-xs text-ivory-highlight/50 hover:text-royal-gold transition-all duration-300 uppercase tracking-widest"
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="flex gap-stack-md">
          <button className="text-royal-gold/70 hover:text-royal-gold transition-colors p-2 border border-royal-gold/10 hover:border-royal-gold/40 transition-all"><Globe size={18}/></button>
          <button className="text-royal-gold/70 hover:text-royal-gold transition-colors p-2 border border-royal-gold/10 hover:border-royal-gold/40 transition-all"><Share2 size={18}/></button>
          <button className="text-royal-gold/70 hover:text-royal-gold transition-colors p-2 border border-royal-gold/10 hover:border-royal-gold/40 transition-all"><Mail size={18}/></button>
        </div>
      </div>
      <div className="text-center">
        <p className="text-[10px] text-ivory-highlight/30 tracking-[0.2em] uppercase leading-loose">
          © 2024 HOP - Royal Indian Paan. Handcrafted for the Elite.<br className="md:hidden" /> All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage: React.FC<{ setPage: (p: Page) => void, addToCart: (p: Product) => void }> = ({ setPage, addToCart }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} className="w-full h-full object-cover opacity-60" alt="Royal Paan Hero" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-matte-black/40 to-matte-black" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl md:text-7xl leading-tight mb-stack-md gold-gradient-text uppercase tracking-tighter"
          >
            Royal Indulgence,<br/>Reimagined.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-sans text-base md:text-xl text-ivory-highlight/80 max-w-2xl mx-auto mb-stack-lg"
          >
            Discover the world's most exclusive handcrafted Paan. A fusion of ancient traditions and modern luxury.
          </motion.p>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col md:flex-row gap-4 md:gap-gutter justify-center"
          >
            <button onClick={() => setPage('products')} className="px-10 py-4 bg-royal-gold text-matte-black font-bold border border-royal-gold hover:bg-transparent hover:text-royal-gold transition-all duration-500 uppercase tracking-widest text-xs">Explore Collection</button>
            <button onClick={() => setPage('about')} className="px-10 py-4 border border-royal-gold text-ivory-highlight hover:bg-royal-gold hover:text-matte-black transition-all duration-500 uppercase tracking-widest text-xs">Our Story</button>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-royal-gold/50 animate-bounce">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to Discover</span>
          <ChevronDown size={20} />
        </div>
      </section>

      {/* Signature Flavors */}
      <section className="py-section-padding bg-matte-black">
        <div className="max-w-7xl mx-auto px-4 md:px-margin-desktop">
          <div className="flex justify-between items-end mb-stack-lg">
            <div>
              <span className="text-royal-gold font-sans text-xs uppercase tracking-[0.2em] mb-2 block tracking-widest">The Signature Series</span>
              <h2 className="font-serif text-3xl md:text-4xl text-ivory-highlight">Curated Flavors</h2>
            </div>
            <button onClick={() => setPage('products')} className="text-royal-gold font-sans text-xs tracking-widest flex items-center gap-2 group hover:text-ivory-highlight transition-colors">
              VIEW ALL <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="flex gap-gutter overflow-x-auto pb-stack-lg hide-scrollbar snap-x">
             {[
               { id: "1", name: "The Maharaja", price: "850", rating: 5, reviews: 124, img: IMAGES.maharaja, desc: "Kashmiri saffron, silver leaf, and secret spices.", tag: "SAFFRON INFUSED" },
               { id: "3", name: "Dark Empress", price: "950", rating: 4, reviews: 56, img: IMAGES.darkEmpress, desc: "70% dark chocolate shell with fresh gulkand.", tag: "SILVER LEAF" },
               { id: "7", name: "Royal Gulkand", price: "750", rating: 5, reviews: 92, img: IMAGES.royalGulkand, desc: "Slow-cooked rose jam with organic cardamom.", tag: "ROSE PETALS" },
               { id: "4", name: "Gold Supreme", price: "2,500", rating: 5, reviews: 42, img: IMAGES.hero, desc: "24K Gold wrapped luxury meetha paan.", tag: "LIMITED" },
             ].map((product) => (
               <div key={product.id} className="min-w-[280px] md:min-w-[340px] snap-start glass-card group transition-all duration-500 hover:border-royal-gold/40 flex flex-col">
                 <div className="aspect-[4/5] overflow-hidden relative">
                   <img src={product.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                   <div className="absolute inset-0 bg-matte-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-royal-gold text-matte-black font-bold text-[10px] tracking-widest uppercase px-6 py-3 transition-transform translate-y-4 group-hover:translate-y-0"
                      >
                        Add to Selection
                      </button>
                   </div>
                 </div>
                 <div className="p-stack-lg flex-grow flex flex-col">
                   <div className="flex justify-between items-start mb-3">
                     <span className="text-[10px] text-royal-gold/60 border border-royal-gold/30 px-2 py-1 tracking-widest">{product.tag}</span>
                     <span className="font-serif text-royal-gold">₹{product.price}</span>
                   </div>
                   <h3 className="font-serif text-2xl text-ivory-highlight mb-1">{product.name}</h3>
                   <p className="font-sans text-sm text-ivory-highlight/60 leading-relaxed">{product.desc}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Why HOP? Accordion-like list */}
      <section className="py-section-padding bg-emerald-deep/10">
        <div className="max-w-7xl mx-auto px-margin-desktop grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-serif text-4xl text-ivory-highlight mb-stack-lg">Why HOP?</h2>
            <div className="space-y-stack-md">
              {[
                { title: "Heritage Ingredients", desc: "We source our betel leaves from specialized growers in Banaras, ensuring each leaf is perfect in texture and maturity." },
                { title: "Zero Tobacco", desc: "100% natural and tobacco-free. We focus on medicinal herbs and digestive excellence." },
                { title: "Craft Presentation", desc: "Each order is served in bespoke glass and wood packaging, making it the perfect gift for royalty." }
              ].map((item, idx) => (
                <div key={idx} className="border-b border-glass-border pb-4 group cursor-default">
                   <div className="flex justify-between items-center">
                     <span className="font-serif text-2xl text-royal-gold">{item.title}</span>
                     <ArrowRight size={20} className="text-royal-gold rotate-45" />
                   </div>
                   <div className="mt-4 text-ivory-highlight/70 font-sans text-sm leading-relaxed">
                     {item.desc}
                   </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-matte-black border border-glass-border overflow-hidden rounded-full p-8">
               <img src={IMAGES.ingredientsRound} className="w-full h-full object-cover rounded-full" alt="Ingredients" />
            </div>
            <div className="absolute -bottom-8 -left-8 glass-card p-stack-lg hidden md:block">
              <div className="text-royal-gold font-serif text-4xl font-bold">100%</div>
              <div className="text-ivory-highlight font-sans text-[10px] tracking-widest uppercase">Handmade Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-section-padding px-margin-mobile text-center">
        <div className="max-w-3xl mx-auto glass-card p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-royal-gold/5 to-transparent -z-10" />
          <h2 className="font-serif text-4xl text-ivory-highlight mb-stack-md relative z-10">Join the Elite Club</h2>
          <p className="font-sans text-sm text-ivory-highlight/60 mb-stack-lg relative z-10">Be the first to know about our limited edition flavors and private events.</p>
          <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto relative z-10">
            <input className="bg-transparent border-0 border-b border-royal-gold/50 text-ivory-highlight focus:ring-0 focus:border-royal-gold transition-all w-full py-3 px-0 font-sans text-sm" placeholder="YOUR EMAIL" type="email" />
            <button className="bg-royal-gold text-matte-black font-sans text-xs tracking-widest font-bold px-8 py-3 hover:bg-ivory-highlight transition-all">SUBSCRIBE</button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const ProductsPage: React.FC<{ addToCart: (p: Product) => void }> = ({ addToCart }) => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const products: Product[] = [
    { id: "1", name: "Silver Royal Paan", price: "850", rating: 5, reviews: 124, img: IMAGES.maharaja, desc: "A majestic blend of premium betel leaf, Kashmiri gulkand, and aged spices, finished with a layer of pure edible silver.", tag: "Bestseller" },
    { id: "2", name: "Saffron Meetha", price: "1,200", rating: 5, reviews: 89, img: IMAGES.maharaja, desc: "Infused with hand-picked saffron strands from Pampore and sun-dried organic rose petals for a transcendental sweetness.", tag: "" },
    { id: "3", name: "Dark Chocolate", price: "950", rating: 4, reviews: 56, img: IMAGES.darkEmpress, desc: "A revolutionary pairing of artisanal 70% dark cocoa and traditional mint essences, gold-dusted for a modern finish.", tag: "" },
    { id: "4", name: "Gold Leaf Supreme", price: "2,500", rating: 5, reviews: 42, img: IMAGES.hero, desc: "Our most exclusive creation, wrapped in 24K edible gold and containing a rare blend of musk and ancient botanicals.", tag: "Limited Edition" },
    { id: "5", name: "Emerald Mint", price: "650", rating: 4, reviews: 112, img: IMAGES.betelLeaf, desc: "A refreshing burst of organic cool mint and menthol crystals, perfect for a palate cleanser after a rich meal.", tag: "" },
    { id: "6", name: "Gift Collection", price: "4,500", rating: 5, reviews: 28, img: IMAGES.giftBox, desc: "An assortment of 12 signature flavors presented in a handcrafted rosewood box with gold inlay work.", tag: "" },
  ];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || 
      (filter === 'Traditional Classics' && (p.name.includes('Royal') || p.name.includes('Meetha'))) ||
      (filter === 'Elite Gift Boxes' && p.name.includes('Gift'));
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[100px] min-h-screen pb-section-padding"
    >
      <header className="px-4 md:px-margin-desktop py-stack-lg">
        <span className="text-royal-gold font-sans text-[10px] tracking-[0.3em] font-bold mb-2 block uppercase text-center md:text-left">The Collection</span>
        <h1 className="font-serif text-3xl md:text-5xl text-royal-gold mb-stack-md text-center md:text-left">Handcrafted Indulgence</h1>
        <p className="font-sans text-sm md:text-lg text-ivory-highlight/60 max-w-2xl text-center md:text-left mx-auto md:mx-0">Discover our curated selection of royal Indian paan, reimagined for the modern epicurean with the world's finest ingredients.</p>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-margin-desktop flex flex-col md:flex-row gap-gutter">
        {/* Mobile Search/Filter Toggle (Hidden on Desktop) */}
        <div className="md:hidden flex flex-col gap-4 mb-8">
           <div className="relative">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-royal-gold/40" />
             <input 
              type="text" 
              placeholder="Filter products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-matte-black/40 border border-royal-gold/20 py-3 pl-10 pr-4 text-ivory-highlight text-sm font-sans focus:border-royal-gold outline-none"
             />
           </div>
           <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
             {['All', 'Traditional Classics', 'Modern Fusions', 'Elite Gift Boxes'].map(f => (
               <button 
                 key={f}
                 onClick={() => setFilter(f)}
                 className={`whitespace-nowrap px-4 py-2 border text-[10px] tracking-widest uppercase transition-all ${filter === f ? 'bg-royal-gold text-matte-black border-royal-gold' : 'border-royal-gold/20 text-ivory-highlight/60'}`}
               >
                 {f}
               </button>
             ))}
           </div>
        </div>

        {/* Sidebar Filters (Desktop Only) */}
        <aside className="hidden md:block w-64 space-y-stack-lg">
          <div className="glass-card p-6">
            <h3 className="text-royal-gold font-sans text-[10px] font-bold tracking-widest uppercase border-b border-glass-border/30 pb-2 mb-4">Search</h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Product name..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent border-b border-royal-gold/20 py-2 text-ivory-highlight text-xs focus:border-royal-gold outline-none"
              />
            </div>
          </div>
          <div className="glass-card p-6">
            <h3 className="text-royal-gold font-sans text-[10px] font-bold tracking-widest uppercase border-b border-glass-border/30 pb-2 mb-4">Collection</h3>
            <div className="space-y-4">
              {['All', 'Traditional Classics', 'Modern Fusions', 'Elite Gift Boxes'].map(f => (
                <label key={f} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="filter"
                    checked={filter === f} 
                    onChange={() => setFilter(f)}
                    className="w-3 h-3 rounded-none border-royal-gold text-royal-gold focus:ring-0 bg-transparent" 
                  />
                  <span className={`text-xs uppercase tracking-widest transition-colors ${filter === f ? 'text-royal-gold' : 'text-ivory-highlight/50 group-hover:text-royal-gold'}`}>{f}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="glass-card p-6">
            <h3 className="text-royal-gold font-sans text-[10px] font-bold tracking-widest uppercase border-b border-glass-border/30 pb-2 mb-4">Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {['Saffron', 'Silver Leaf', 'Dark Chocolate', 'Rose Petals'].map(i => (
                <span key={i} className="text-[9px] border border-royal-gold/10 px-2 py-1 cursor-pointer hover:bg-royal-gold/10 transition-colors uppercase tracking-widest text-ivory-highlight/40 hover:text-royal-gold">{i}</span>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-stack-lg">
          {filteredProducts.length > 0 ? filteredProducts.map((p) => (
            <motion.div 
              key={p.id}
              whileHover={{ y: -10 }}
              className="glass-card p-stack-lg flex flex-col group transition-all duration-500 hover:border-royal-gold/40"
            >
              <div className="aspect-square overflow-hidden mb-stack-md relative bg-emerald-deep/10 border border-royal-gold/5">
                <img src={p.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={p.name} />
                {p.tag && (
                  <div className="absolute top-4 left-4 bg-royal-gold text-matte-black text-[10px] font-bold px-2 py-1 tracking-widest uppercase shadow-lg">
                    {p.tag}
                  </div>
                )}
                <div className="absolute inset-0 bg-matte-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <button 
                      onClick={() => addToCart(p)}
                      className="bg-ivory-highlight text-matte-black font-bold text-[10px] tracking-[0.2em] uppercase px-6 py-3 scale-90 group-hover:scale-100 transition-transform"
                    >
                        Quick Add
                    </button>
                </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-xl text-royal-gold group-hover:text-ivory-highlight transition-colors">{p.name}</h3>
                <span className="font-serif text-xl text-ivory-highlight">₹{p.price}</span>
              </div>
              <div className="flex items-center gap-1 mb-stack-md">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={10} className={idx < p.rating ? "text-royal-gold fill-royal-gold" : "text-royal-gold/10"} />
                ))}
                <span className="text-[10px] text-ivory-highlight/30 ml-2 tracking-widest">{p.reviews} REVIEWS</span>
              </div>
              <p className="text-xs text-ivory-highlight/50 leading-relaxed mb-8 flex-grow">{p.desc}</p>
              <button 
                onClick={() => addToCart(p)}
                className="w-full py-4 bg-transparent border border-royal-gold text-royal-gold font-bold text-[10px] tracking-widest uppercase hover:bg-royal-gold hover:text-matte-black transition-all duration-500"
              >
                Reserve Now
              </button>
            </motion.div>
          )) : (
            <div className="col-span-full py-20 text-center glass-card border-dashed">
               <p className="text-ivory-highlight/50 font-serif text-2xl mb-4 italic">No treasures found matching your search.</p>
               <button onClick={() => {setSearch(''); setFilter('All');}} className="text-royal-gold text-xs uppercase tracking-widest border-b border-royal-gold">Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const AboutPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[100px]"
    >
      <section className="relative px-margin-mobile md:px-margin-desktop py-section-padding overflow-hidden">
        <div className="hero-gradient absolute inset-0 z-0 opacity-40"></div>
        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-stack-lg items-center">
          <div>
            <span className="font-sans text-[10px] text-royal-gold tracking-[0.4em] mb-stack-md block font-bold">OUR LEGACY</span>
            <h1 className="font-serif text-5xl md:text-6xl text-royal-gold mb-stack-lg leading-tight">Where Heritage <br/>Meets Modernity</h1>
            <p className="font-sans text-lg text-ivory-highlight/80 max-w-xl leading-relaxed mb-stack-md">
                At House of Paan, we transform the centuries-old Indian tradition of post-meal indulgence into a contemporary sensory experience. Every betel leaf is a canvas, hand-selected from the heart of Banaras and draped in the finest silver and gold leaf.
            </p>
            <div className="flex gap-stack-lg">
                <div className="text-center">
                    <div className="text-3xl font-serif text-royal-gold">10k+</div>
                    <div className="text-[10px] tracking-widest uppercase text-ivory-highlight/40">Loyal Members</div>
                </div>
                <div className="text-center border-l border-royal-gold/20 pl-stack-lg">
                    <div className="text-3xl font-serif text-royal-gold">7th</div>
                    <div className="text-[10px] tracking-widest uppercase text-ivory-highlight/40">Gen Artisans</div>
                </div>
            </div>
          </div>
          <div className="relative aspect-[4/5] rounded-none overflow-hidden border border-glass-border shadow-[0_0_50px_rgba(11,45,32,0.5)]">
            <img src={IMAGES.aboutHero} className="w-full h-full object-cover" alt="Heritage" />
          </div>
        </div>
      </section>

      {/* Story Bento */}
      <section className="py-section-padding px-margin-desktop bg-surface-dim">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-section-padding/2">
            <h2 className="font-serif text-4xl text-royal-gold mb-4">The Pillars of Perfection</h2>
            <div className="gold-underline mx-auto max-w-[150px]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter h-auto md:h-[600px] grid-rows-2">
            <div className="md:col-span-2 glass-card p-stack-lg flex flex-col justify-end group transition-all duration-500 hover:bg-emerald-deep/40">
              <Star size={48} className="text-royal-gold mb-stack-lg group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-3xl text-ivory-highlight mb-2">Authentic Provenance</h3>
              <p className="font-sans text-sm text-ivory-highlight/60">Every ingredient is traceable to its historical origin, ensuring a taste that is truly royal.</p>
            </div>
            <div className="glass-card p-stack-lg flex flex-col items-center justify-center text-center group border-royal-gold/10">
              <ArrowRight size={48} className="text-royal-gold mb-stack-lg -rotate-45" />
              <h3 className="font-serif text-2xl text-ivory-highlight mb-2">Temp Controlled</h3>
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-ivory-highlight/40">Precise Chilling</p>
            </div>
            <div className="glass-card p-stack-lg flex flex-col items-center justify-center text-center group border-royal-gold/10">
              <Globe size={48} className="text-royal-gold mb-stack-lg" />
              <h3 className="font-serif text-2xl text-ivory-highlight mb-2">Master Trained</h3>
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-ivory-highlight/40">7th Gen Artisans</p>
            </div>
            <div className="glass-card p-stack-lg flex flex-col justify-end md:col-span-1 border-royal-gold/10">
              <h3 className="font-serif text-2xl text-royal-gold mb-2">24/7 Concierge</h3>
              <p className="font-sans text-xs text-ivory-highlight/60">Dedicated delivery for late-night luxury.</p>
            </div>
            <div className="md:col-span-3 glass-card flex flex-col md:flex-row items-center overflow-hidden">
               <div className="p-stack-lg md:w-1/2">
                 <h3 className="font-serif text-3xl text-ivory-highlight mb-4">Elite Membership</h3>
                 <p className="font-sans text-sm text-ivory-highlight/60 mb-stack-lg">Join the HOP Inner Circle for exclusive access to limited-edition harvests.</p>
                 <button className="px-8 py-3 bg-royal-gold text-matte-black font-bold uppercase text-[10px] tracking-widest hover:bg-ivory-highlight transition-all">Apply for Invite</button>
               </div>
               <div className="md:w-1/2 h-full">
                 <img src={IMAGES.membershipBox} className="w-full h-full object-cover opacity-80" alt="Membership" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-section-padding px-margin-desktop bg-matte-black">
         <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-stack-lg">
            {[
              { text: "The Chocolate Gold Paan is quite literally the most exquisite thing I've ever tasted. It's a complete sensory journey.", name: "Aditya Mehra", role: "Art Collector", img: IMAGES.testimonial1 },
              { text: "HOP has elevated the humble paan into an art form. The packaging itself is worth the experience.", name: "Sana Kapoor", role: "Lifestyle Blogger", img: IMAGES.testimonial2 },
              { text: "Ordering for our corporate event was seamless. The Silver Royal collection left every guest in absolute awe.", name: "Vikram Singh", role: "CEO, Stratos Corp", img: IMAGES.testimonial3 }
            ].map((t, idx) => (
              <div key={idx} className="p-stack-lg glass-card border-l-4 border-l-royal-gold flex flex-col h-full">
                <div className="flex gap-1 text-royal-gold mb-stack-md">
                   {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="font-sans text-sm text-ivory-highlight/80 mb-stack-lg flex-grow italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-stack-md mt-auto">
                   <img src={t.img} className="w-12 h-12 rounded-full border border-royal-gold object-cover shadow-lg" alt={t.name} />
                   <div>
                     <h4 className="font-serif text-lg text-royal-gold">{t.name}</h4>
                     <p className="font-sans text-[10px] text-ivory-highlight/40 uppercase tracking-widest">{t.role}</p>
                   </div>
                </div>
              </div>
            ))}
         </div>
      </section>
    </motion.div>
  );
};

const ContactPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[100px] min-h-screen"
    >
      <section className="px-margin-desktop py-stack-lg mb-stack-lg">
         <h1 className="font-serif text-5xl md:text-7xl text-royal-gold leading-tight uppercase gold-gradient-text tracking-tighter">Connect with the <br/>House</h1>
      </section>
      
      <section className="max-w-7xl mx-auto px-margin-desktop grid md:grid-cols-2 gap-24 pb-section-padding">
        {/* Form */}
        <div>
          <form className="space-y-stack-lg">
            <div className="relative group">
              <input className="peer block w-full border-0 border-b border-royal-gold/30 bg-transparent py-4 px-0 font-sans text-ivory-highlight focus:ring-0 focus:border-royal-gold transition-colors" placeholder=" " type="text" />
              <label className="absolute top-4 left-0 -z-10 font-sans text-[10px] tracking-widest uppercase text-ivory-highlight/30 transition-all peer-focus:-translate-y-8 peer-placeholder-shown:translate-y-0 group-hover:text-royal-gold">FULL NAME</label>
            </div>
            <div className="relative group">
              <input className="peer block w-full border-0 border-b border-royal-gold/30 bg-transparent py-4 px-0 font-sans text-ivory-highlight focus:ring-0 focus:border-royal-gold transition-colors" placeholder=" " type="email" />
              <label className="absolute top-4 left-0 -z-10 font-sans text-[10px] tracking-widest uppercase text-ivory-highlight/30 transition-all peer-focus:-translate-y-8 peer-placeholder-shown:translate-y-0 group-hover:text-royal-gold">EMAIL ADDRESS</label>
            </div>
            <div className="relative group">
              <select className="peer block w-full border-0 border-b border-royal-gold/30 bg-transparent py-4 px-0 font-sans text-ivory-highlight focus:ring-0 focus:border-royal-gold transition-colors appearance-none cursor-pointer">
                <option className="bg-matte-black text-ivory-highlight">General Inquiry</option>
                <option className="bg-matte-black text-ivory-highlight">Bulk Event Orders</option>
                <option className="bg-matte-black text-ivory-highlight">Membership Application</option>
              </select>
              <label className="absolute -top-4 left-0 font-sans text-[10px] tracking-widest uppercase text-ivory-highlight/30">SUBJECT OF INQUIRY</label>
              <ChevronDown className="absolute right-0 top-4 text-royal-gold/50 pointer-events-none" size={20} />
            </div>
            <div className="relative group">
              <textarea className="peer block w-full border-0 border-b border-royal-gold/30 bg-transparent py-4 px-0 font-sans text-ivory-highlight focus:ring-0 focus:border-royal-gold transition-colors resize-none" placeholder=" " rows={3}></textarea>
              <label className="absolute top-4 left-0 -z-10 font-sans text-[10px] tracking-widest uppercase text-ivory-highlight/30 transition-all peer-focus:-translate-y-8 peer-placeholder-shown:translate-y-0 group-hover:text-royal-gold">MESSAGE</label>
            </div>
            <button type="submit" className="w-full py-5 bg-royal-gold text-matte-black font-sans text-xs tracking-[0.3em] font-bold hover:bg-ivory-highlight transition-all duration-500 shadow-[0_10px_20px_-10px_rgba(221,179,89,0.5)]">
              SEND INQUIRY
            </button>
          </form>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-between">
          <div className="space-y-stack-lg">
            <div className="glass-card p-stack-lg hover:border-royal-gold transition-all duration-500">
              <div className="flex items-center gap-2 mb-4 text-royal-gold">
                 <MapPin size={24} />
                 <h3 className="font-serif text-2xl">The Flagship Store</h3>
              </div>
              <p className="text-ivory-highlight/70 font-sans mb-1">Royal Plaza, 12th Floor</p>
              <p className="text-ivory-highlight/70 font-sans mb-6">Colaba, Mumbai - 400001</p>
              <div className="flex items-center gap-2 text-royal-gold font-sans text-sm group cursor-pointer hover:translate-x-2 transition-transform">
                <Phone size={16} />
                <span>+91 22 4500 1200</span>
              </div>
            </div>
            <div className="glass-card p-stack-lg hover:border-royal-gold transition-all duration-500">
              <div className="flex items-center gap-2 mb-4 text-royal-gold">
                 <Mail size={24} />
                 <h3 className="font-serif text-2xl">Concierge Desk</h3>
              </div>
              <p className="text-ivory-highlight/70 font-sans mb-6">Our specialists are available for consultation regarding bespoke flavors for your private events.</p>
              <div className="flex items-center gap-2 text-royal-gold font-sans text-sm group cursor-pointer hover:translate-x-2 transition-transform">
                <Mail size={16} />
                <span>concierge@houseofpaan.com</span>
              </div>
            </div>
          </div>
          <div className="mt-stack-lg border border-glass-border rounded-none overflow-hidden aspect-video relative group">
            <img src={IMAGES.map} className="w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000" alt="Mumbai Map" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-matte-black/40 backdrop-blur-md px-6 py-3 border border-royal-gold/50 flex items-center gap-2 group-hover:scale-110 transition-transform">
                <MapPin className="text-royal-gold" size={20} />
                <span className="font-sans text-[10px] tracking-widest text-royal-gold font-bold">VIEW ON MAP</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const PrivacyPolicyPage: React.FC = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-[150px] pb-section-padding px-4 md:px-margin-desktop max-w-4xl mx-auto"
  >
    <h1 className="font-serif text-4xl md:text-5xl text-royal-gold mb-12 uppercase tracking-tighter">Privacy Policy</h1>
    <div className="space-y-12 text-ivory-highlight/70 font-sans leading-loose text-sm md:text-base">
      <section>
        <h2 className="text-royal-gold font-serif text-2xl mb-4">The Promise of Discretion</h2>
        <p>At House of Paan (HOP), we understand that privacy is the cornerstone of trust for our discerning clientele. Your data is treated with the same meticulous care as our heritage ingredients. We never sell, lease, or trade your personal information to third parties.</p>
      </section>
      
      <section>
        <h2 className="text-royal-gold font-serif text-2xl mb-4">Information Collection</h2>
        <p>We collect only the essential details required to provide our handcrafted experiences: your name for the reservation, your address for secure delivery, and your contact details for concierge communication. All digital transactions are processed through encrypted, industry-standard gateways.</p>
      </section>

      <section>
        <h2 className="text-royal-gold font-serif text-2xl mb-4">The Elite Membership Circle</h2>
        <p>Members of our Inner Circle enjoy enhanced privacy protocols. Information regarding private events and bespoke harvests is kept strictly confidential within the House and is never shared beyond the intended participants.</p>
      </section>

      <section>
        <h2 className="text-royal-gold font-serif text-2xl mb-4">Digital Sophistication</h2>
        <p>Our platform uses sophisticated cookies solely to enhance your browsing experience—such as remembering your cart selection or preferences. You may adjust your browser settings at any time to manage these digital markers.</p>
      </section>

      <section className="border-t border-royal-gold/10 pt-12 text-center italic text-ivory-highlight/40">
        <p>For any inquiries regarding your privacy, please contact the Concierge Desk at privacy@houseofpaan.com</p>
      </section>
    </div>
  </motion.div>
);

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Cart actions
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  return (
    <div className="min-h-screen bg-matte-black selection:bg-royal-gold selection:text-matte-black overflow-x-hidden">
      <Navbar 
        activePage={activePage} 
        setPage={setActivePage} 
        openCart={() => setIsCartOpen(true)} 
        cartCount={cart.reduce((a, c) => a + c.quantity, 0)}
      />
      
      <CartSlideout 
        isOpen={isCartOpen} 
        close={() => setIsCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

      <main>
        <AnimatePresence mode="wait">
          {activePage === 'home' && <HomePage key="home" setPage={setActivePage} addToCart={addToCart} />}
          {activePage === 'products' && <ProductsPage key="products" addToCart={addToCart} />}
          {activePage === 'about' && <AboutPage key="about" />}
          {activePage === 'contact' && <ContactPage key="contact" />}
          {activePage === 'privacy' && <PrivacyPolicyPage key="privacy" />}
        </AnimatePresence>
      </main>

      <Footer setPage={setActivePage} />
    </div>
  );
}

