export default function ExpertCard({ expert }) {
  return (
    <div className="border p-4 rounded text-center">
      <img src={expert.image} alt={expert.name} className="w-32 h-32 mx-auto rounded-full mb-2"/>
      <h3 className="font-bold">{expert.name}</h3>
      <p>{expert.specialization}</p>
    </div>
  );
}
