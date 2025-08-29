"use client";

import { useContext } from "react";
import Link from "next/link";
import { UserContext } from "@/app/context/UserProvider";

export default function Navbar() {
  const { user, logout } = useContext(UserContext);

  return (
    <nav className="w-full text-white px-6 py-3 flex items-center justify-between">
      {/* Logo / Title */}
      <div className="text-xl font-bold">
        <Link href="/" className="text-gray-400 hover:text-white transition">
          Quiz.ai
        </Link>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-3">
        

        {/* Dark Mode Button (moon icon) */}
        <button className="bg-neutral-900 p-2 rounded-md hover:bg-neutral-800 transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </button>

        {/* Auth Section */}
        {user ? (
          <>
            <span className="text-gray-300 text-sm hidden sm:block">
              {user.email}
            </span>
            <button
              onClick={logout}
              className="bg-black-500 cursor-pointer text-white px-4 py-2 rounded-md font-medium hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            href="/auth/signin"
            className="bg-black-500 text-white px-4 py-2 rounded-md font-medium hover:bg-neutral-800 transition"
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
