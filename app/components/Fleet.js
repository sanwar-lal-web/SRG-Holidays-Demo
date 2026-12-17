import { Users, Briefcase, ArrowRight } from "lucide-react";

const cars = [
  {
    name: "Premium Sedan",
    model: "Dzire / Etios",
    passengers: "4 Passengers",
    luggage: "2 Bags",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
  },
  {
    name: "Luxury SUV",
    model: "Innova Crysta",
    passengers: "6-7 Passengers",
    luggage: "4 Bags",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800",
  },
  {
    name: "Premium SUV",
    model: "Fortuner",
    passengers: "7 Passengers",
    luggage: "4 Bags",
    image: "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?w=800",
  },
];

export default function Fleet() {
  return (
    <section className="fleet" id="fleet">
      <div className="fleet-heading">
        <p className="eyebrow">TRAVEL IN COMFORT</p>
        <h2>Explore Our Premium Fleet</h2>
        <p>Choose the perfect ride for your journey.</p>
      </div>

      <div className="fleet-grid">
        {cars.map((car) => (
          <div className="car-card" key={car.name}>
            <div className="car-image">
              <img src={car.image} alt={`${car.name} cab`} />
            </div>

            <div className="car-details">
              <p className="car-model">{car.model}</p>
              <h3>{car.name}</h3>

              <div className="car-info">
                <span><Users size={16} /> {car.passengers}</span>
                <span><Briefcase size={16} /> {car.luggage}</span>
              </div>

              <a
                href={`https://wa.me/919649274278?text=${encodeURIComponent(
                  `Hello SRG Holidays, I want to enquire about ${car.name} (${car.model}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="car-button"
              >
                Enquire Now <ArrowRight size={17} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}