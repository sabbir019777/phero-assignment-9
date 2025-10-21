import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function PlantDetails() {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    fetch("/plants.json")
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.plantId === parseInt(id));
        setPlant(found);
      });
  }, [id]);

  const handleSubmit = e => {
    e.preventDefault();
    toast.success("Consultation booked successfully!");
    setForm({ name: "", email: "" });
  };

  if (!plant) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-4">
        <img src={plant.image} alt={plant.plantName} className="w-full md:w-1/2 h-64 object-cover rounded"/>
        <div className="flex-1">
          <h2 className="text-3xl font-bold">{plant.plantName}</h2>
          <p className="mt-2">{plant.description}</p>
          <p className="mt-2">Price: ${plant.price}</p>
          <p>Rating: {plant.rating}</p>
          <p>Stock: {plant.availableStock}</p>
          <p>Care Level: {plant.careLevel}</p>
          <p>Provider: {plant.providerName}</p>
        </div>
      </div>

      <div className="mt-8 p-4 border rounded">
        <h3 className="text-xl font-bold mb-2">Book Consultation</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md">
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            required
            onChange={e => setForm({...form, name: e.target.value})}
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            required
            onChange={e => setForm({...form, email: e.target.value})}
            className="border p-2 rounded"
          />
          <button className="bg-green-600 text-white py-2 rounded mt-2 hover:bg-green-700">
            Book Now
          </button>
        </form>
      </div>
    </div>
  );
}
