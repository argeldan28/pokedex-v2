import React from 'react';

const pokemonTypes = [
    'all', 'normal', 'fire', 'water', 'electric', 'grass', 'ice',
    'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
];

const typeColors = {
    all: 'bg-red-600 text-white shadow-[0_2px_0_#992222]',
    normal: 'bg-type-normal text-gray-900',
    fire: 'bg-type-fire text-white',
    water: 'bg-type-water text-white',
    electric: 'bg-type-electric text-gray-900',
    grass: 'bg-type-grass text-gray-900',
    ice: 'bg-type-ice text-gray-900',
    fighting: 'bg-type-fighting text-white',
    poison: 'bg-type-poison text-white',
    ground: 'bg-type-ground text-gray-900',
    flying: 'bg-type-flying text-gray-900',
    psychic: 'bg-type-psychic text-white',
    bug: 'bg-type-bug text-gray-900',
    rock: 'bg-type-rock text-gray-900',
    ghost: 'bg-type-ghost text-white',
    dragon: 'bg-type-dragon text-white',
    dark: 'bg-type-dark text-white',
    steel: 'bg-type-steel text-gray-900',
    fairy: 'bg-type-fairy text-gray-900'
};

const TypeFilters = ({ selectedType, onTypeSelect }) => {
    return (
        <div className="w-full overflow-x-auto py-2 pb-4 mb-6 hide-scrollbar flex justify-start">
            <div className="flex gap-2 px-4 whitespace-nowrap">
                {pokemonTypes.map((type) => {
                    const isSelected = selectedType === type;
                    return (
                        <button
                            key={type}
                            onClick={() => onTypeSelect(type)}
                            className={`
                px-4 py-1.5 rounded-full text-sm font-bold uppercase transition-all duration-300
                ${isSelected ? 'ring-2 ring-offset-2 ring-emerald-500 scale-110 shadow-md opacity-100' : 'opacity-70 hover:opacity-100 hover:scale-105'}
                ${typeColors[type]}
              `}
                        >
                            {type}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default TypeFilters;
