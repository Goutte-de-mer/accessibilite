"use client";
import { Home, Calendar, BarChart3, Settings, Plus } from "lucide-react";
import Header from "./Header";
import { useState } from "react";
import Modal from "./Modal";
import EventCard from "./EventCard";
import Link from "next/link";
import Sidebar from "./Sidebar";

const events = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2R8ZW58MXx8fHwxNzY0NTc0NDcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Concert",
    date: "15 Décembre 2025",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMG11c2ljfGVufDF8fHx8MTc2NDU4NDU4MXww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Concert",
    date: "22 Décembre 2025",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1566735355835-bddb43dc3f63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZlJTIwcGVyZm9ybWFuY2UlMjBzdGFnZXxlbnwxfHx8fDE3NjQ1ODQ1ODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Concert",
    date: "30 Décembre 2025",
  },
];

export function Dashboard() {
  const [isPopupOpen, setIsPopupOpen] = useState(true);

  return (
    <>
      {/* Header */}
      <Header />

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}
      <div className="absolute top-[70px] right-0 bottom-0 left-0 overflow-auto p-8 sm:left-[70px]">
        <h2 className="mb-6">Mes évènements</h2>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>
      </div>

      <button
        onClick={() => setIsPopupOpen(true)}
        className="absolute right-8 bottom-8 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-linear-to-br from-pink-500 to-pink-600 text-white shadow-lg transition-shadow hover:shadow-xl"
        aria-label="Ajouter un évènement"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Popup */}

      <Modal isOpen={isPopupOpen} setIsOpen={setIsPopupOpen} />
    </>
  );
}
