import { useEffect, useState } from "react";
import HeroSlider from "../components/HeroSlider";
import PlantCard from "../components/PlantCard";
import ExpertCard from "../components/ExpertCard";

export default function Home() {
  const [plants, setPlants] = useState([]);
  const experts = [
    { id: 1, name: "Alice Green", specialization: "Air Purifiers", image: "https://i.postimg.cc/example-expert1.png" },
    { id: 2, name: "Bob Flora", specialization: "Decor Plants", image: "https://i.postimg.cc/example-expert2.png" },
    { id: 3, name: "Cathy Leaf", specialization: "Medicinal Plants", image: "https://i.postimg.cc/example-expert3.png" }
  ];

  useEffect(() => {
    fetch("/plants.json")
      .then(res => res.json())
      .then(data => setPlants(data));
  }, []);

  return (
    <div>
      <HeroSlider />
      <section className="my-8">
        <h2 className="text-2xl font-bold mb-4">Top Rated Indoor Plants</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plants.map(plant => <PlantCard key={plant.plantId} plant={plant} />)}
        </div>
      </section>

      <section className="my-8 bg-green-50 p-4 rounded">
        <h2 className="text-2xl font-bold mb-4">Plant Care Tips</h2>
        <ul className="list-disc ml-6">
          <li>Water plants 2-3 times a week depending on species.</li>
          <li>Provide bright indirect sunlight.</li>
          <li>Use natural fertilizer monthly.</li>
        </ul>
      </section>

      <section className="my-8">
        <h2 className="text-2xl font-bold mb-4">Meet Our Green Experts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {experts.map(expert => <ExpertCard key={expert.id} expert={expert} />)}
        </div>
      </section>

      <section className="my-8 bg-green-100 p-4 rounded">
        <h2 className="text-2xl font-bold mb-4">Eco Decor Ideas</h2>
        <p>Add plants creatively to enhance your indoor space with a natural vibe.</p>
      </section>
    </div>
  );
}
