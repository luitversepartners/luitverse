import { useEffect, useMemo, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CircleArrowOutUpRight,
  Compass,
  Instagram,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  MoveUpRight,
  Palette,
  Phone,
  Send,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { approach, portfolioItems, services, whatsappContacts } from '@/data';
import { supabase } from '@/lib/supabase';

type Page = 'home' | 'about' | 'services' | 'portfolio' | 'contact';
type ContactForm = {
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  project_description: string;
};

type PageLink = { label: string; page: Page };

const pageLinks: PageLink[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Portfolio', page: 'portfolio' },
  { label: 'Contact', page: 'contact' },
];

const initialForm: ContactForm = {
  full_name: '',
  business_name: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  project_description: '',
};

function getPageFromHash(): Page {
  const hash = window.location.hash.replace('#', '') as Page;
  return pageLinks.some((link) => link.page === hash) ? hash : 'home';
}

function App() {
  const [page, setPage] = useState<Page>(() => getPageFromHash());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = (): void => {
      setPage(getPageFromHash());
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextPage: Page): void => {
    window.location.hash = nextPage;
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#f3f4f5] text-[#101214]">
      <Header page={page} mobileMenuOpen={mobileMenuOpen} onNavigate={navigate} onToggleMenu={() => setMobileMenuOpen((open) => !open)} />
      <main>
        {page === 'home' && <HomePage onNavigate={navigate} />}
        {page === 'about' && <AboutPage onNavigate={navigate} />}
        {page === 'services' && <ServicesPage onNavigate={navigate} />}
        {page === 'portfolio' && <PortfolioPage onNavigate={navigate} />}
        {page === 'contact' && <ContactPage />}
      </main>
      <Footer onNavigate={navigate} />
      <WhatsAppFloat open={whatsappOpen} onToggle={() => setWhatsappOpen((open) => !open)} />
    </div>
  );
}

function Header({ page, mobileMenuOpen, onNavigate, onToggleMenu }: { page: Page; mobileMenuOpen: boolean; onNavigate: (page: Page) => void; onToggleMenu: () => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#101214]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <button onClick={() => onNavigate('home')} aria-label="Luitverse Partners home" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-1.5">
            <img src="/Luitverse_Logo.png" alt="Luitverse Partners logo" className="h-full w-full object-contain" />
          </span>
          <span className="hidden font-display text-[11px] font-bold tracking-[0.22em] text-white sm:block">LUITVERSE<br /><span className="font-normal tracking-[0.38em] text-white/55">PARTNERS</span></span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {pageLinks.map((link) => (
            <button key={link.page} onClick={() => onNavigate(link.page)} className={`nav-link text-[11px] font-semibold uppercase tracking-[0.12em] ${page === link.page ? 'active' : ''}`}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('contact')} className="primary-button hidden sm:inline-flex">Let&apos;s talk <ArrowRight size={14} /></button>
          <button onClick={onToggleMenu} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}>
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <nav className="border-t border-white/10 bg-[#101214] px-5 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {pageLinks.map((link) => (
              <button key={link.page} onClick={() => onNavigate(link.page)} className={`flex items-center justify-between border-b border-white/10 py-4 text-left text-xs font-semibold uppercase tracking-[0.14em] ${page === link.page ? 'text-[#c8a96b]' : 'text-white'}`}>
                {link.label}<ArrowRight size={14} />
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function HomePage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <>
      <section className="noise relative flex min-h-[760px] items-end overflow-hidden bg-[#101214] px-5 pb-16 pt-32 text-white sm:min-h-[820px] sm:px-8 lg:min-h-screen lg:px-12 lg:pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_79%_23%,rgba(200,169,107,0.18),transparent_27%),radial-gradient(circle_at_10%_95%,rgba(255,255,255,0.06),transparent_30%)]" />
        <div className="absolute right-[-10%] top-[12%] hidden h-[560px] w-[560px] rounded-full border border-[#c8a96b]/30 md:block" />
        <div className="absolute right-[7%] top-[25%] hidden h-[325px] w-[325px] rounded-full border border-white/15 md:block" />
        <div className="absolute right-[13%] top-[34%] hidden h-3 w-3 rounded-full bg-[#c8a96b] shadow-[0_0_0_8px_rgba(200,169,107,0.12)] md:block" />
        <div className="absolute bottom-[19%] right-[12%] hidden rotate-[-12deg] text-right font-display text-[11px] uppercase tracking-[0.28em] text-white/40 md:block">Strategy<br />Creativity<br />Digital growth</div>
        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <div className="max-w-5xl">
            <div className="mb-8 flex items-center gap-4 reveal"><span className="h-px w-10 bg-[#c8a96b]" /><span className="eyebrow">Independent creative partner</span></div>
            <h1 className="font-display max-w-5xl text-[clamp(3.3rem,9vw,9.3rem)] font-extrabold leading-[0.91] tracking-[-0.08em] text-white reveal reveal-delay-1">WE BUILD<br /><span className="text-[#c8a96b]">BRANDS</span> THAT<br />MOVE THE WORLD.</h1>
            <div className="mt-10 flex max-w-2xl flex-col justify-between gap-8 md:flex-row md:items-end reveal reveal-delay-2">
              <p className="max-w-md text-sm leading-7 text-white/60 sm:text-base">From strategy and storytelling to content and digital marketing, Luitverse Partners helps businesses create a powerful digital presence and connect with the audiences that matter.</p>
              <div className="flex shrink-0 flex-wrap gap-3">
                <button onClick={() => onNavigate('services')} className="primary-button">Explore services <ArrowDownRight size={15} /></button>
                <button onClick={() => onNavigate('contact')} className="outline-button">Let&apos;s talk</button>
              </div>
            </div>
          </div>
          <div className="mt-20 flex items-end justify-between border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.2em] text-white/40 reveal reveal-delay-3"><span>Building brands.<br />Beyond borders.</span><span className="flex items-center gap-2"><span className="h-8 w-px bg-[#c8a96b]" />Scroll to explore</span><span className="hidden sm:block">Guwahati · India<br />Working across borders</span></div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div><span className="eyebrow">01 / The partnership</span><div className="mt-12 hidden h-px w-24 bg-[#101214]/20 lg:block" /></div>
          <div><h2 className="font-display max-w-4xl text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-6xl lg:text-7xl">More than marketing.<br /><span className="text-[#a4a9ad]">A partner in your growth.</span></h2><p className="mt-8 max-w-xl text-base leading-8 text-[#6f7579]">Luitverse Partners is a creative and digital marketing agency focused on helping businesses build stronger brands, communicate effectively and grow their presence across digital platforms.</p><button onClick={() => onNavigate('about')} className="underline-link mt-10">About Luitverse <span /></button></div>
        </div>
      </section>

      <section className="bg-[#1b2025] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] items-end gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div><span className="eyebrow">02 / Momentum</span><h2 className="mt-8 max-w-xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-6xl">BRANDS WITH<br /><span className="text-[#c8a96b]">MOMENTUM.</span><br />GROWTH WITH PURPOSE.</h2></div>
          <div className="border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0"><div className="font-display text-[clamp(5rem,13vw,12rem)] font-extrabold leading-none tracking-[-0.1em] text-white">200<span className="text-[#c8a96b]">K+</span></div><p className="mt-5 max-w-md text-sm leading-7 text-white/55">Milestone claim — exact metric, reporting period and supporting evidence to be confirmed before publication.</p><div className="mt-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45"><span className="h-2 w-2 rounded-full bg-[#c8a96b]" /> Editable proof point</div></div>
        </div>
      </section>

      <ServicesPreview onNavigate={onNavigate} />
      <ApproachSection />
      <PortfolioPreview onNavigate={onNavigate} />
      <WhySection />
      <CtaSection onNavigate={onNavigate} />
    </>
  );
}

function ServicesPreview({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <section className="bg-[#f3f4f5] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"><div className="mx-auto max-w-[1440px]"><div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><div><span className="eyebrow">03 / What we do</span><h2 className="mt-7 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-6xl">Built for the<br /><span className="text-[#a4a9ad]">next chapter.</span></h2></div><button onClick={() => onNavigate('services')} className="underline-link">View all services <span /></button></div><div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.slice(0, 6).map((service) => <ServiceCard key={service.number} service={service} onNavigate={onNavigate} />)}</div></div></section>;
}

function ServiceCard({ service, onNavigate }: { service: (typeof services)[number]; onNavigate: (page: Page) => void }) {
  return <article className="group relative min-h-[390px] overflow-hidden bg-[#101214] text-white"><img src={service.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-55" /><div className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/60 to-transparent" /><div className="relative flex min-h-[390px] flex-col justify-between p-6 sm:p-7"><div className="flex justify-between"><span className="font-display text-4xl font-medium tracking-[-0.08em] text-[#c8a96b]">{service.number}</span><CircleArrowOutUpRight size={20} className="text-white/55 transition duration-300 group-hover:rotate-45 group-hover:text-[#c8a96b]" /></div><div><h3 className="max-w-xs font-display text-xl font-bold leading-tight tracking-[-0.03em]">{service.shortTitle}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-white/60">{service.description}</p><button onClick={() => onNavigate('contact')} className="mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-[#c8a96b]">Discuss your project <span className="ml-2">↗</span></button></div></div></article>;
}

function ApproachSection() {
  return <section className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-36"><div className="mx-auto max-w-[1440px]"><span className="eyebrow">04 / Our approach</span><div className="mt-12 grid gap-12 lg:grid-cols-[0.7fr_1.3fr]"><h2 className="max-w-md font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-6xl">Clarity in.<br /><span className="text-[#a4a9ad]">Momentum out.</span></h2><div className="divide-y divide-[#101214]/10 border-y border-[#101214]/10">{approach.map(([number, title, copy]) => <div key={number} className="group grid gap-5 py-6 sm:grid-cols-[64px_180px_1fr] sm:items-center"><span className="font-display text-sm font-semibold text-[#c8a96b]">{number}</span><h3 className="font-display text-lg font-bold tracking-[-0.03em] transition group-hover:text-[#c8a96b]">{title}</h3><p className="text-sm leading-6 text-[#747a7f]">{copy}</p></div>)}</div></div></div></section>;
}

function PortfolioPreview({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <section className="bg-[#f3f4f5] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"><div className="mx-auto max-w-[1440px]"><div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><div><span className="eyebrow">05 / Portfolio ecosystem</span><h2 className="mt-7 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-6xl">Different industries.<br /><span className="text-[#a4a9ad]">One thoughtful direction.</span></h2></div><button onClick={() => onNavigate('portfolio')} className="underline-link">View our work <span /></button></div><div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{portfolioItems.slice(0, 6).map((item, index) => <PortfolioCard key={item.name} item={item} featured={index === 0} />)}</div></div></section>;
}

function PortfolioCard({ item, featured = false }: { item: (typeof portfolioItems)[number]; featured?: boolean }) {
  return <article className={`group relative overflow-hidden bg-[#101214] text-white ${featured ? 'sm:col-span-2 lg:col-span-2' : ''}`}><div className={`relative ${featured ? 'aspect-[1.6/1] lg:aspect-[1.65/1]' : 'aspect-[1.18/1]'}`}><img src={item.image} alt="" className="absolute inset-0 h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" /><div className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/15 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6 sm:p-8"><div className="mb-5 flex items-center justify-between gap-4"><span className="border border-white/30 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em]">{item.label}</span><MoveUpRight size={18} className="text-[#c8a96b] transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div><h3 className={`max-w-lg font-display font-bold leading-tight tracking-[-0.04em] ${featured ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>{item.name}</h3><p className="mt-2 text-xs uppercase tracking-[0.1em] text-white/45">{item.category}</p></div></div></article>;
}

function WhySection() {
  const reasons = [
    { icon: Sparkles, title: 'Creative-first thinking', copy: 'Ideas with a point of view, not content for content’s sake.' },
    { icon: Target, title: 'Strategy-led execution', copy: 'Every creative choice connected to a bigger business goal.' },
    { icon: MessageCircle, title: 'Consistent communication', copy: 'A close working rhythm that keeps priorities clear.' },
    { icon: Layers3, title: 'Tailored solutions', copy: 'The right mix of thinking, making and momentum for you.' },
    { icon: BriefcaseBusiness, title: 'Multi-industry experience', copy: 'Fresh perspective shaped by different kinds of businesses.' },
    { icon: Compass, title: 'Long-term partnership', copy: 'Built to grow with your next chapter, not just launch it.' },
  ];
  return <section className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-36"><div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[0.7fr_1.3fr]"><div><span className="eyebrow">06 / Why us</span><h2 className="mt-8 max-w-lg font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-6xl">YOUR VISION.<br /><span className="text-[#a4a9ad]">OUR STRATEGY.</span><br />SHARED SUCCESS.</h2></div><div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{reasons.map(({ icon: Icon, title, copy }) => <div key={title} className="border-t border-[#101214]/15 pt-5"><Icon size={20} strokeWidth={1.5} className="text-[#c8a96b]" /><h3 className="mt-5 font-display text-base font-bold tracking-[-0.02em]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#747a7f]">{copy}</p></div>)}</div></div></section>;
}

function CtaSection({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <section className="noise relative overflow-hidden bg-[#101214] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"><div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-[#c8a96b]/35 sm:h-[440px] sm:w-[440px]" /><div className="absolute -right-2 top-20 h-56 w-56 rounded-full border border-white/10 sm:right-24 sm:h-72 sm:w-72" /><div className="relative mx-auto max-w-[1440px]"><span className="eyebrow">Start a conversation</span><h2 className="mt-8 max-w-4xl font-display text-5xl font-bold leading-[0.98] tracking-[-0.07em] sm:text-7xl lg:text-8xl">READY TO MAKE<br />YOUR BRAND <span className="text-[#c8a96b]">UNFORGETTABLE?</span></h2><div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/15 pt-7 sm:flex-row sm:items-end"><p className="max-w-sm text-sm leading-7 text-white/55">Let&apos;s create something meaningful. Tell us about your business, your vision and your next big goal.</p><div className="flex flex-wrap gap-3"><button onClick={() => onNavigate('contact')} className="primary-button">Start a project <ArrowRight size={14} /></button><button onClick={() => onNavigate('contact')} className="outline-button">Talk to our team</button></div></div></div></section>;
}

function AboutPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <PageShell eyebrow="About Luitverse Partners" title={<>WE BELIEVE EVERY<br /><span className="text-[#a4a9ad]">BRAND HAS A STORY</span><br />WORTH TELLING.</>} intro="A growing creative and digital marketing agency helping businesses strengthen their digital identity through strategy, content, branding and marketing."><section className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-36"><div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"><div><span className="eyebrow">Who we are</span><div className="mt-12 aspect-[4/5] overflow-hidden bg-[#101214]"><img src="https://images.pexels.com/photos/13658923/pexels-photo-13658923.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Monochrome editorial portrait" className="h-full w-full object-cover grayscale" /></div></div><div className="lg:pt-12"><p className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl">We make the space between a good idea and a recognised brand feel intentional.</p><p className="mt-8 max-w-xl text-base leading-8 text-[#747a7f]">We believe growth is not just about being seen. It is about being remembered for the right reasons. Our work brings sharp thinking and expressive craft together, so businesses can communicate with more clarity and move with more confidence.</p><div className="mt-16 grid gap-10 border-t border-[#101214]/15 pt-8 sm:grid-cols-2"><div><span className="eyebrow">Our vision</span><p className="mt-4 text-sm leading-7 text-[#747a7f]">To become a trusted creative and digital growth partner for ambitious brands across industries and borders.</p></div><div><span className="eyebrow">Our mission</span><p className="mt-4 text-sm leading-7 text-[#747a7f]">To help businesses communicate better, build stronger digital identities and create meaningful connections with their audiences.</p></div></div></div></div></section><section className="bg-[#f3f4f5] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"><div className="mx-auto max-w-[1440px]"><span className="eyebrow">Our working philosophy</span><div className="mt-10 grid gap-4 md:grid-cols-3"><div className="bg-[#101214] p-7 text-white md:col-span-2 md:min-h-[280px]"><Palette size={22} className="text-[#c8a96b]" /><h2 className="mt-16 max-w-lg font-display text-3xl font-bold tracking-[-0.05em] sm:text-5xl">Make it meaningful.<br />Make it last.</h2></div><div className="flex min-h-[280px] flex-col justify-between bg-white p-7"><span className="font-display text-5xl font-bold tracking-[-0.08em] text-[#c8a96b]">01</span><p className="text-sm leading-7 text-[#747a7f]">Listen deeply. Ask better questions. Build from what is true.</p></div><div className="flex min-h-[280px] flex-col justify-between bg-white p-7"><span className="font-display text-5xl font-bold tracking-[-0.08em] text-[#c8a96b]">02</span><p className="text-sm leading-7 text-[#747a7f]">Keep the big picture close and the details even closer.</p></div><div className="flex min-h-[280px] flex-col justify-between bg-[#c8a96b] p-7"><span className="font-display text-5xl font-bold tracking-[-0.08em] text-[#101214]">03</span><p className="text-sm leading-7 text-[#101214]/70">Choose progress over noise. Build the next right thing.</p></div></div><button onClick={() => onNavigate('contact')} className="primary-button mt-12">Work with us <ArrowRight size={14} /></button></div></section></PageShell>;
}

function PageShell({ eyebrow, title, intro, children }: { eyebrow: string; title: React.ReactNode; intro: string; children: React.ReactNode }) {
  return <><section className="bg-[#101214] px-5 pb-20 pt-36 text-white sm:px-8 lg:px-12 lg:pb-28 lg:pt-48"><div className="mx-auto max-w-[1440px]"><span className="eyebrow">{eyebrow}</span><h1 className="mt-8 max-w-6xl font-display text-5xl font-extrabold leading-[0.94] tracking-[-0.08em] sm:text-7xl lg:text-8xl">{title}</h1><p className="mt-10 max-w-xl text-base leading-8 text-white/55">{intro}</p></div></section>{children}</>;
}

function ServicesPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <PageShell eyebrow="Services / Strategy, creativity, digital growth" title={<>THE RIGHT<br /><span className="text-[#c8a96b]">MOMENTUM</span><br />FOR YOUR BRAND.</>} intro="No fixed packages. No one-size-fits-all answers. We shape the right mix of thinking and making around where your business is going next."><section className="bg-[#f3f4f5] px-5 py-20 sm:px-8 lg:px-12 lg:py-32"><div className="mx-auto max-w-[1440px]">{services.map((service) => <article key={service.number} className="grid gap-10 border-t border-[#101214]/15 py-12 lg:grid-cols-[90px_0.8fr_1fr_0.7fr] lg:items-start lg:gap-8"><div className="font-display text-4xl font-medium tracking-[-0.08em] text-[#c8a96b]">{service.number}</div><div><h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.04em] sm:text-3xl">{service.title}</h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#747a7f]">{service.description}</p></div><ul className="space-y-3 text-sm text-[#4e555a]">{service.includes.map((include) => <li key={include} className="flex items-start gap-3"><Check size={15} className="mt-0.5 shrink-0 text-[#c8a96b]" />{include}</li>)}</ul><div className="flex flex-col items-start gap-5 lg:items-end"><div className="h-32 w-full overflow-hidden sm:w-48 lg:h-40 lg:w-48"><img src={service.image} alt="" className="h-full w-full object-cover grayscale transition hover:scale-105 hover:grayscale-0" /></div><button onClick={() => onNavigate('contact')} className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#101214]">Request a custom proposal <ArrowRight size={13} className="ml-2 inline text-[#c8a96b]" /></button></div></article>)}</div></section><section className="bg-[#1b2025] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 sm:flex-row sm:items-end"><div><span className="eyebrow">A considered starting point</span><h2 className="mt-7 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-6xl">Let&apos;s build the<br /><span className="text-[#c8a96b]">right brief together.</span></h2></div><button onClick={() => onNavigate('contact')} className="primary-button">Request a proposal <ArrowRight size={14} /></button></div></section></PageShell>;
}

function PortfolioPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const [filter, setFilter] = useState('All');
  const filters = ['All', ...Array.from(new Set(portfolioItems.map((item) => item.filter)))];
  const visibleItems = useMemo(() => filter === 'All' ? portfolioItems : portfolioItems.filter((item) => item.filter === filter), [filter]);
  return <PageShell eyebrow="Portfolio / Selected ecosystem" title={<>A FEW<br /><span className="text-[#a4a9ad]">WORLDS</span><br />WE HAVE ENTERED.</>} intro="A selection of brands and ventures across hospitality, mobility, construction, recruitment, wellness and technology. Each story is labelled accurately and ready for its next chapter."><section className="bg-[#f3f4f5] px-5 py-20 sm:px-8 lg:px-12 lg:py-32"><div className="mx-auto max-w-[1440px]"><div className="flex flex-wrap gap-2 border-b border-[#101214]/15 pb-8">{filters.map((itemFilter) => <button key={itemFilter} onClick={() => setFilter(itemFilter)} className={`rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition ${filter === itemFilter ? 'border-[#101214] bg-[#101214] text-white' : 'border-[#101214]/15 text-[#747a7f] hover:border-[#101214]/50 hover:text-[#101214]'}`}>{itemFilter}</button>)}</div><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visibleItems.map((item, index) => <PortfolioCard key={item.name} item={item} featured={index === 0 && visibleItems.length > 3} />)}</div><div className="mt-20 grid gap-8 border-t border-[#101214]/15 pt-10 lg:grid-cols-3"><div><span className="eyebrow">Project detail system</span><p className="mt-4 text-sm leading-7 text-[#747a7f]">Every case study can be expanded with approved creative samples, scope, project details and measured outcomes.</p></div><div><span className="eyebrow">Results</span><p className="mt-4 text-sm leading-7 text-[#747a7f]">Editable statistic fields stay blank until the reporting period and supporting evidence are confirmed.</p></div><div><span className="eyebrow">Next project</span><button onClick={() => onNavigate('contact')} className="underline-link mt-5">Add your brand <span /></button></div></div></div></section></PageShell>;
}

function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setStatus('submitting');
    setErrorMessage('');
    const { error } = await supabase.from('contact_inquiries').insert(form);
    if (error) {
      setStatus('error');
      setErrorMessage('We could not submit your enquiry right now. Please email us directly and we will get back to you.');
      return;
    }
    setStatus('success');
    setForm(initialForm);
  };

  return <PageShell eyebrow="Contact / Start a conversation" title={<>LET&apos;S MAKE<br /><span className="text-[#c8a96b]">SOMETHING</span><br />MEANINGFUL.</>} intro="Tell us about your business, your vision and your next big goal. We will come back with the right questions and a considered next step."><section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-32"><div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24"><div><span className="eyebrow">Talk to our team</span><div className="mt-12 space-y-8"><ContactDetail icon={Mail} label="Email" value="luitversepartners@gmail.com" href="mailto:luitversepartners@gmail.com" /><ContactDetail icon={Phone} label="Phone" value="+91 8474894473" href="tel:+918474894473" /><ContactDetail icon={Phone} label="Phone" value="+91 8135996208" href="tel:+918135996208" /><ContactDetail icon={Instagram} label="Instagram" value="@luitverse.partners" href="https://www.instagram.com/luitverse.partners/" /></div><div className="mt-14 border-t border-[#101214]/15 pt-7"><p className="text-sm leading-7 text-[#747a7f]">Prefer WhatsApp? Choose a number and start a direct conversation.</p><div className="mt-5 flex flex-col items-start gap-3">{whatsappContacts.map((contact) => <a key={contact.href} href={contact.href} target="_blank" rel="noreferrer" className="underline-link">WhatsApp {contact.label} <span /></a>)}</div></div></div><div className="bg-[#f3f4f5] p-6 sm:p-10"><div className="mb-8"><span className="eyebrow">Project enquiry</span><h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.05em]">Start with the essentials.</h2></div><form onSubmit={handleSubmit} className="space-y-5"><div className="grid gap-5 sm:grid-cols-2"><FormField label="Full name" name="full_name" value={form.full_name} onChange={handleChange} required /><FormField label="Business name" name="business_name" value={form.business_name} onChange={handleChange} required /></div><div className="grid gap-5 sm:grid-cols-2"><FormField label="Email address" name="email" type="email" value={form.email} onChange={handleChange} required /><FormField label="Phone number" name="phone" value={form.phone} onChange={handleChange} /></div><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#747a7f]">Service interested in</span><select name="service" value={form.service} onChange={handleChange} required className="w-full border-b border-[#101214]/20 bg-transparent px-0 py-3 text-sm outline-none transition focus:border-[#c8a96b]"><option value="">Select a service</option>{services.map((service) => <option key={service.shortTitle} value={service.shortTitle}>{service.shortTitle}</option>)}</select></label><FormField label="Approximate budget" name="budget" value={form.budget} onChange={handleChange} placeholder="Optional" /></div><label className="block"><span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#747a7f]">Project description</span><textarea name="project_description" value={form.project_description} onChange={handleChange} required rows={5} placeholder="What are you building, launching or growing?" className="w-full resize-none border-b border-[#101214]/20 bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-[#a4a9ad] focus:border-[#c8a96b]" /></label><button type="submit" disabled={status === 'submitting'} className="primary-button mt-3 disabled:cursor-wait disabled:opacity-60">{status === 'submitting' ? 'Sending...' : 'Send enquiry'} <Send size={14} /></button>{status === 'success' && <p className="flex items-center gap-2 text-sm text-green-700"><Check size={15} /> Thank you. Your enquiry has been received.</p>}{status === 'error' && <p className="text-sm leading-6 text-red-700">{errorMessage} <a href="mailto:luitversepartners@gmail.com" className="font-semibold underline">Email us directly.</a></p>}</form></div></div></section></PageShell>;
}

function ContactDetail({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href: string }) {
  return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className="group flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#101214]/15 transition group-hover:border-[#c8a96b]"><Icon size={16} strokeWidth={1.5} /></span><span><span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#747a7f]">{label}</span><span className="mt-2 block text-sm font-medium transition group-hover:text-[#c8a96b]">{value}</span></span></a>;
}

function FormField({ label, name, value, onChange, type = 'text', placeholder, required = false }: { label: string; name: keyof ContactForm; value: string; onChange: (event: ChangeEvent<HTMLInputElement>) => void; type?: string; placeholder?: string; required?: boolean }) {
  return <label className="block"><span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#747a7f]">{label}</span><input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} className="w-full border-b border-[#101214]/20 bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-[#a4a9ad] focus:border-[#c8a96b]" /></label>;
}

function Footer({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <footer className="bg-[#101214] px-5 pb-8 pt-20 text-white sm:px-8 lg:px-12 lg:pt-28"><div className="mx-auto max-w-[1440px]"><div className="grid gap-14 border-b border-white/15 pb-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr]"><div><div className="flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white p-2"><img src="/Luitverse_Logo.png" alt="Luitverse Partners logo" className="h-full w-full object-contain" /></span><span className="font-display text-sm font-bold tracking-[0.21em]">LUITVERSE<br /><span className="font-normal tracking-[0.35em] text-white/50">PARTNERS</span></span></div><p className="mt-8 max-w-xs font-display text-2xl font-semibold leading-tight tracking-[-0.04em]">Building Brands.<br /><span className="text-[#c8a96b]">Beyond Borders.</span></p></div><div><span className="eyebrow">Explore</span><div className="mt-6 flex flex-col items-start gap-3">{pageLinks.map((link) => <button key={link.page} onClick={() => onNavigate(link.page)} className="text-sm text-white/55 transition hover:text-white">{link.label}</button>)}</div></div><div><span className="eyebrow">Services</span><div className="mt-6 flex flex-col items-start gap-3">{['Social Media Management', 'Content Creation', 'Digital Marketing', 'Branding & Identity', 'Strategy & Growth'].map((item) => <button key={item} onClick={() => onNavigate('services')} className="text-left text-sm text-white/55 transition hover:text-white">{item}</button>)}</div></div><div><span className="eyebrow">Contact</span><div className="mt-6 flex flex-col items-start gap-3 text-sm text-white/55"><a href="mailto:luitversepartners@gmail.com" className="transition hover:text-white">luitversepartners@gmail.com</a><a href="tel:+918474894473" className="transition hover:text-white">+91 8474894473</a><a href="tel:+918135996208" className="transition hover:text-white">+91 8135996208</a><a href="https://www.instagram.com/luitverse.partners/" target="_blank" rel="noreferrer" className="transition hover:text-white">@luitverse.partners</a></div></div></div><div className="flex flex-col justify-between gap-5 pt-6 text-[10px] uppercase tracking-[0.15em] text-white/35 sm:flex-row sm:items-center"><span>© 2026 Luitverse Partners. All Rights Reserved.</span><div className="flex items-center gap-4"><a href="https://www.instagram.com/luitverse.partners/" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-[#c8a96b]"><Instagram size={17} /></a><a href="mailto:luitversepartners@gmail.com" aria-label="Email" className="transition hover:text-[#c8a96b]"><Mail size={17} /></a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-[#c8a96b]"><Linkedin size={17} /></a></div></div></div></footer>;
}

function WhatsAppFloat({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">{open && <div className="w-64 overflow-hidden rounded-2xl border border-[#101214]/10 bg-white p-2 shadow-2xl"><div className="px-3 py-3"><p className="font-display text-sm font-bold">Talk to Luitverse</p><p className="mt-1 text-xs leading-5 text-[#747a7f]">Choose a WhatsApp number to start.</p></div>{whatsappContacts.map((contact) => <a key={contact.href} href={contact.href} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl px-3 py-3 text-xs font-semibold transition hover:bg-[#f3f4f5]">{contact.label}<ArrowRight size={14} className="text-[#c8a96b]" /></a>)}</div>}<button onClick={onToggle} aria-label="Open WhatsApp contacts" className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#c8a96b] text-[#101214] shadow-[0_8px_30px_rgba(200,169,107,0.35)] transition hover:scale-105"><MessageCircle size={24} strokeWidth={1.8} className="transition group-hover:rotate-[-12deg]" /></button></div>;
}

export default App;
