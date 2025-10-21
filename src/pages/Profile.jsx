import { useState } from "react";
import { auth } from "../firebase-config";
import { updateProfile } from "firebase/auth";
import { toast } from "react-hot-toast";

export default function Profile() {
  const user = auth.currentUser;
  const [name, setName] = useState(user.displayName || "");
  const [photo, setPhoto] = useState(user.photoURL || "");

  const handleUpdate = async () => {
    try {
      await updateProfile(user, { displayName: name, photoURL: photo });
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded flex flex-col gap-4">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>
      <img src={user.photoURL || "https://i.postimg.cc/0j4kX0gP/default-avatar.png"} alt="avatar" className="w-32 h-32 rounded-full mx-auto"/>
      <input type="text" value={name} onChange={e => setName(e.target.value)} className="border p-2 rounded" placeholder="Name"/>
      <input type="text" value={photo} onChange={e => setPhoto(e.target.value)} className="border p-2 rounded" placeholder="Photo URL"/>
      <p>Email: {user.email}</p>
      <button onClick={handleUpdate} className="bg-green-600 text-white py-2 rounded hover:bg-green-700">Update Profile</button>
    </div>
  );
}
