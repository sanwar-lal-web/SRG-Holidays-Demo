import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Fleet from "./components/Fleet"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Fleet />

        <section className="services" id="services">
          <p className="eyebrow">TRAVEL YOUR WAY</p>
          <h2>Every Journey, Made Special.</h2>
          <div className="service-grid">
            <div className="service-card">
              <span>01</span>
              <h3>Airport Transfers</h3>
              <p>Reliable pickup and drop services for airport travel.</p>
            </div>
            <div className="service-card">
              <span>02</span>
              <h3>Outstation Cabs</h3>
              <p>Comfortable rides for your long-distance journeys.</p>
            </div>
            <div className="service-card">
              <span>03</span>
              <h3>Local Travel</h3>
              <p>Explore your city with convenient cab services.</p>
            </div>
          </div>
        </section>

        <section className="why-us">
          <div>
            <p className="eyebrow">THE SRG EXPERIENCE</p>
            <h2>More Than Just A Ride.</h2>
            <p>
              Enjoy a comfortable travel experience with
              professional service and convenient booking.
            </p>
          </div>
          <div className="why-points">
            <p>✓ Comfortable Travel</p>
            <p>✓ Easy Booking</p>
            <p>✓ Customer Support</p>
            <p>✓ Flexible Travel Options</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}