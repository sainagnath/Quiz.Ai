"use client";

import { useContext } from 'react';
import { UserContext } from './context/UserProvider';
import { BackgroundBeamsDemo } from './components/ui/BackgroundBeamsDemo';
import Navbar from './components/ui/Navbar';

export default function Home() {
  const { user, logout, loading } = useContext(UserContext);

  if (loading) return <p>Loading...</p>;

  return (
    <main className="flex min-h-screen flex-col items-center px-6 pt-2">
      <Navbar />
      <BackgroundBeamsDemo />
    </main>
  );
}
