import { FaInstagram, FaFacebook, FaPinterest } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-green-800 text-white p-6 mt-10">
      <div className="flex justify-between flex-wrap">
        <div>
          <h2 className="font-bold text-xl mb-2">GreenNest</h2>
          <p>Indoor Plant Care & Store</p>
        </div>
        <div className="flex gap-6">
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Privacy Policy</a>
        </div>
        <div className="flex gap-4 text-2xl">
          <FaInstagram />
          <FaFacebook />
          <FaPinterest />
        </div>
      </div>
      <p className="text-center mt-4">© 2025 GreenNest. All rights reserved.</p>
    </footer>
  );
}
