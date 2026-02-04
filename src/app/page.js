"use client";
import TravelCard from "@/components/TravelCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          CMD Travel Diary
        </h1>
        <p className="mt-4 text-gray-400 text-lg">Capturing moments across the globe.</p>
      </div>

      {/* Bento Grid Layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <TravelCard 
          image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" 
          location="Maldives" 
          description="Clear blue waters and white sands. A perfect getaway for sunset lovers." 
        />
        <TravelCard 
          image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" 
          location="Swiss Alps" 
          description="Breathtaking mountain peaks and fresh winter air." 
        />
        <TravelCard 
          image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" 
          location="Tokyo, Japan" 
          description="Neon lights and endless energy. The heart of modern culture." 
        />
      </div>
    </main>
  );
}"use client";
import TravelCard from "@/components/TravelCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          CMD Travel Diary
        </h1>
        <p className="mt-4 text-gray-400 text-lg">Capturing moments across the globe.</p>
      </div>

      {/* Bento Grid Layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <TravelCard 
          image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" 
          location="Maldives" 
          description="Clear blue waters and white sands. A perfect getaway for sunset lovers." 
        />
        <TravelCard 
          image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" 
          location="Swiss Alps" 
          description="Breathtaking mountain peaks and fresh winter air." 
        />
        <TravelCard 
          image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" 
          location="Tokyo, Japan" 
          description="Neon lights and endless energy. The heart of modern culture." 
        />
      </div>
    </main>
  );
}