import { HiOutlineCalculator, HiOutlineShieldCheck, HiOutlineLightningBolt } from 'react-icons/hi';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import GSTGuide from '../components/Info/GSTGuide';
import FAQ from '../components/Info/FAQ';
import GSTForm from '../components/Calculator/GSTForm';
import GSTResult from '../components/Calculator/GSTResult';
import HistoryCard from '../components/Calculator/HistoryCard';
import Card from '../components/Common/Card';
import Button from '../components/Common/Button';
import { useGST } from '../hooks/useGST';
import { APP_NAME, APP_TAGLINE } from '../constants/appConstants';

function CalculatorSection() {
  const gst = useGST();

  return (
    <section id="calculator" className="py-16 sm:py-20">
      <div className="section-container">
        <div className="mb-10 text-center">
          <h2 className="section-title">GST Calculator</h2>
          <p className="section-subtitle">
            Enter your amount and GST rate to get an instant breakdown
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <Card>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <HiOutlineCalculator size={24} />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Calculate GST</h3>
                <p className="text-sm text-slate-500">CGST, SGST & IGST breakdown</p>
              </div>
            </div>

            <GSTForm
              amount={gst.amount}
              setAmount={gst.setAmount}
              rate={gst.rate}
              setRate={gst.setRate}
              mode={gst.mode}
              setMode={gst.setMode}
              error={gst.error}
              onCalculate={gst.handleCalculate}
              onReset={gst.handleReset}
            />

            <GSTResult result={gst.result} />
            <HistoryCard history={gst.history} />
          </Card>
        </div>
      </div>
    </section>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-background to-emerald-50" />
      <div className="section-container text-center">
        <div className="mx-auto max-w-3xl">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            100% Free &middot; No Sign-up Required
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {APP_NAME}
          </h1>

          <p className="mt-4 text-lg font-medium text-primary sm:text-xl">{APP_TAGLINE}</p>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Calculate GST instantly with accurate CGST, SGST and IGST calculations.
          </p>

          <div className="mt-8">
            <a href="#calculator">
              <Button className="px-8 py-3 text-base">Calculate Now</Button>
            </a>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              { icon: HiOutlineLightningBolt, title: 'Instant Results', desc: 'Get GST breakdown in seconds' },
              { icon: HiOutlineShieldCheck, title: 'Accurate', desc: 'Precise CGST, SGST & IGST split' },
              { icon: HiOutlineCalculator, title: 'All Rates', desc: 'Supports all standard GST slabs' },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl bg-white/80 p-5 shadow-card backdrop-blur-sm transition-shadow hover:shadow-card-hover"
              >
                <feature.icon className="mx-auto mb-2 text-primary" size={28} />
                <h3 className="font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-title">About Smart GST Calculator</h2>
          <p className="section-subtitle">
            A free, easy-to-use tool built for businesses, freelancers, and individuals in India
          </p>

          <Card className="mt-8 text-left">
            <p className="leading-relaxed text-slate-600">
              Smart GST Calculator helps you quickly compute Goods and Services Tax with a clear
              breakdown of CGST, SGST, and IGST. Whether you are creating invoices, checking
              product prices, or learning how GST works, this tool gives you accurate results
              in both exclusive and inclusive modes.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Built with a clean MERN architecture, it is designed to be fast, reliable, and
              accessible on any device — from desktop to mobile.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <CalculatorSection />
        <GSTGuide />
        <AboutSection />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
