import { Link } from "react-router-dom";

export default function PlantCard({ plant }) {
  return (
    <div className="border rounded shadow p-4 flex flex-col">
      <img src={plant.image} alt={plant.plantName} className="h-40 w-full object-cover rounded mb-2"/>
      <h3 className="font-bold text-lg">{plant.plantName}</h3>
      <p>Price: ${plant.price}</p>
      <p>Rating: {plant.rating}</p>
      <Link to={`/plant/${plant.plantId}`} className="mt-auto bg-green-600 text-white py-1 rounded text-center hover:bg-green-700">
        View Details
      </Link>
    </div>
  );
}
