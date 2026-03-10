import React from 'react';
import { motion } from 'framer-motion';

const typeColors = {
    bug: 'bg-type-bug',
    dark: 'bg-type-dark text-white',
    dragon: 'bg-type-dragon text-white',
    electric: 'bg-type-electric',
    fairy: 'bg-type-fairy',
    fighting: 'bg-type-fighting text-white',
    fire: 'bg-type-fire text-white',
    flying: 'bg-type-flying',
    ghost: 'bg-type-ghost text-white',
    grass: 'bg-type-grass',
    ground: 'bg-type-ground',
    ice: 'bg-type-ice',
    normal: 'bg-type-normal',
    poison: 'bg-type-poison text-white',
    psychic: 'bg-type-psychic text-white',
    rock: 'bg-type-rock',
    steel: 'bg-type-steel',
    water: 'bg-type-water text-white',
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            type: 'spring',
            stiffness: 100,
            damping: 12
        }
    }
};

const PokemonCard = ({ pokemon, onClick }) => {
    const primaryType = pokemon.types[0];
    const bgClass = typeColors[primaryType] || 'bg-gray-200';

    return (
        <motion.div
            layoutId={`card-${pokemon.id}`}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.05, y: -8, rotateY: 5, rotateX: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onClick(pokemon)}
            className={`relative rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden cursor-pointer ${bgClass}`}
            style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
        >
            {/* Background Decorator */}
            <div className="absolute -right-8 -bottom-8 opacity-20 pointer-events-none">
                <svg fill="currentColor" width="160" height="160" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2zm0 2a8 8 0 0 0-7.9 7H8v2H4.1a8 8 0 0 0 7.9 7 8 8 0 0 0 7.9-7h-3.9v-2h3.9A8 8 0 0 0 12 4zm0 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
                </svg>
            </div>

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                    <motion.h2 layoutId={`title-${pokemon.id}`} className="text-2xl font-bold capitalize text-shadow-sm mb-2 opacity-95">
                        {pokemon.name}
                    </motion.h2>
                    <div className="flex flex-col gap-2">
                        {pokemon.types.map((type) => (
                            <span key={type} className="inline-block px-3 py-1 bg-white/30 rounded-full text-sm font-semibold capitalize w-max backdrop-blur-[2px] shadow-sm">
                                {type}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="text-xl font-black opacity-40">
                    #{String(pokemon.id).padStart(3, '0')}
                </div>
            </div>

            <div className="relative z-10 flex justify-center mt-4">
                <motion.img
                    layoutId={`image-${pokemon.id}`}
                    src={pokemon.image}
                    alt={`${pokemon.name} official artwork`}
                    className="w-40 h-40 object-contain drop-shadow-2xl"
                    style={{ translateZ: 50 }}
                    loading="lazy"
                />
            </div>
        </motion.div>
    );
};

export default PokemonCard;
