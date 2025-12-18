import { Avatar, Badge } from "@mantine/core";
import { LogOut } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [menu, setMenu] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleDocClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setMenu(false);
      }
    };
    document.addEventListener("mousedown", handleDocClick);
    return () => document.removeEventListener("mousedown", handleDocClick);
  }, []);

  return (
    <>
    <div className="bg-[#2887d4] text-white py-3 flex mx-5 mt-5 rounded-4xl justify-between flex-row">
      <div onClick={() => navigate("/")} className=" cursor-pointer text-3xl font-stretch-expanded flex items-center justify-center px-2">
        <img src="/logo.png" alt="logo" className="w-10 h-10 mr-2 rounded-full "/>
      </div>
      <div className="flex flex-row">
        <Link to="/" className="mx-5 my-auto hover:text-yellow-400">
          Home
        </Link>
        <Link to="/builder" className="mx-5 my-auto hover:text-yellow-400">
          Builder
        </Link>
        <Link to="/about" className="mx-5 my-auto hover:text-yellow-400">
          About
        </Link>
        <Link to="/contact" className="mx-5 my-auto hover:text-yellow-400">
          Contact
        </Link>
      </div>
      <div className="flex flex-row mr-5 gap-5 justify-center items-center relative">
        <div className="relative" ref={containerRef}>
          <Avatar
            onClick={() => setMenu((s) => !s)}
            src="https://avatar.iran.liara.run/public"
            alt="it's me"
            className="w-12 cursor-pointer"
          />
          {menu && (
            <div className="absolute right-0 flex gap-2 top-full mt-2 bg-gray-300 text-black w-25 p-3 rounded-lg shadow-lg z-10 flex-col">
              <div className="font-semibold cursor-pointer">profile</div>
              <div className="font-semibold cursor-pointer">resumes</div>
              <div className="font-semibold text-red-500 cursor-pointer flex flex-row items-center justify-center gap-2">logout <LogOut size={20}/> </div>
            </div>
          )}
        </div>
        <Badge className="bg-[#d62a0cbd] rounded-2xl p-2 h-6 pt-1 flex justify-center items-center">
          Basic
        </Badge>
      </div>
    </div>
    </>
  );
};

export default Header;
