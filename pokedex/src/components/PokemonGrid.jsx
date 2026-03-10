import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PokemonCard from './PokemonCard';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const PokemonGrid = ({ pokemonList, onPokemonClick }) => {
    if (pokemonList.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center h-64 text-center"
            >
                <p className="text-gray-500 dark:text-gray-400 text-xl font-medium">No Pokémon found.</p>
                <p className="text-gray-400 dark:text-gray-500 mt-2">Try adjusting your search or filters.</p>
            </motion.div>
        );
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 max-w-7xl mx-auto"
        >
            <AnimatePresence>
                {pokemonList.map((pokemon) => (
                    <PokemonCard
                        key={pokemon.id}
                        pokemon={pokemon}
                        onClick={onPokemonClick}
                    />
                ))}
            </AnimatePresence>
        </motion.div>
    );
};

export default PokemonGrid;
