"use client"; // This allows interactivity
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function TravelCard({ image, location, description }) {
  const [likes, setLikes] = useState(Math.floor(Math.random() * 50));
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setLikes(isLiked ? likes - 1 : likes + 1);
    setIsLiked(!isLiked);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl"
    >
      {/* Image with Hover Zoom */}
      <div className="overflow-hidden h-80">
        <img 
          src={image} 
          alt={location} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content Overlay */}
      <div className="p-6 text-white">
        <h3 className="text-2xl font-bold tracking-tight">{location}</h3>
        <p className="mt-2 text-gray-200 text-sm leading-relaxed">{description}</p>
        
        <div className="flex justify-between items-center mt-6">
          <button 
            onClick={handleLike}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 hover:bg-white/40 transition-all"
          >
            <Heart className={isLiked ? "fill-red-500 text-red-500" : "text-white"} size={20} />
            <span className="font-medium">{likes}</span>
          </button>
          <span className="text-xs uppercase tracking-widest text-white/50">Explore</span>
        </div>
      </div>
    </motion.div>
  );
}"use client"; // This allows interactivity
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function TravelCard({ image, location, description }) {
  const [likes, setLikes] = useState(Math.floor(Math.random() * 50));
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setLikes(isLiked ? likes - 1 : likes + 1);
    setIsLiked(!isLiked);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl"
    >
      {/* Image with Hover Zoom */}
      <div className="overflow-hidden h-80">
        <img 
          src={image} 
          alt={location} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content Overlay */}
      <div className="p-6 text-white">
        <h3 className="text-2xl font-bold tracking-tight">{location}</h3>
        <p className="mt-2 text-gray-200 text-sm leading-relaxed">{description}</p>
        
        <div className="flex justify-between items-center mt-6">
          <button 
            onClick={handleLike}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 hover:bg-white/40 transition-all"
          >
            <Heart className={isLiked ? "fill-red-500 text-red-500" : "text-white"} size={20} />
            <span className="font-medium">{likes}</span>
          </button>
          <span className="text-xs uppercase tracking-widest text-white/50">Explore</span>
        </div>
      </div>
    </motion.div>
  );
}