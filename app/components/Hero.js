'use client';

import {
  MapPin,
  CalendarDays,
  Clock,
  ArrowRight,
  ShieldCheck,
  CarFront
} from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">
          YOUR JOURNEY, OUR RESPONSIBILITY
        </p>

        <h1>
          Travel Beyond
          <br />
          <span>Expectations.</span>
        </h1>

        <p className="hero-description">
          Experience comfortable, reliable and
          affordable cab services for every journey.
        </p>

        <div className="hero-buttons">
          <a href="#booking" className="primary-btn">
            Book Your Ride <ArrowRight size={18} />
          </a>

          <a href="#fleet" className="secondary-btn">
            Explore Fleet
          </a>
        </div>

        <div className="trust-points">
          <span><ShieldCheck /> Safe Travel</span>
          <span><CarFront /> Premium Cabs</span>
        </div>
      </div>

      <div className="booking-card" id="booking">
        <h2>Book Your Journey</h2>
        <p>Plan your next trip with SRG Holidays.</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();

            const data = new FormData(e.currentTarget);
            const message = [
              "Hello SRG Holidays!",
              `Pickup: ${data.get("pickup")}`,
              `Drop: ${data.get("drop")}`,
              `Date: ${data.get("date")}`,
              `Time: ${data.get("time")}`
            ].join("\n");

            window.open(
              `https://wa.me/919649274278?text=${encodeURIComponent(message)}`,
              "_blank"
            );
          }}
        >
          <label>Pickup Location</label>
          <div className="booking-input">
            <MapPin />
            <input name="pickup" placeholder="Enter pickup city" required />
          </div>

          <label>Drop Location</label>
          <div className="booking-input">
            <MapPin />
            <input name="drop" placeholder="Enter destination" required />
          </div>

          <label>Journey Date</label>
          <div className="booking-input">
            <CalendarDays />
            <input name="date" type="date" required />
          </div>

          <label>Pickup Time</label>
          <div className="booking-input">
            <Clock />
            <input name="time" type="time" required />
          </div>

          <button className="booking-submit" type="submit">
            Enquire on WhatsApp <ArrowRight />
          </button>
        </form>
      </div>
    </section>
  );
}