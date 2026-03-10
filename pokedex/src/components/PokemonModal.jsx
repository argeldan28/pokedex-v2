import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const PokemonModal = ({ pokemon, onClose }) => {
    const audioRef = useRef(null);
    if (!pokemon) return null;

    const playCry = (e) => {
        e.stopPropagation();
        if (audioRef.current) {
            audioRef.current.volume = 0.5;
            audioRef.current.play();
        }
    };

    // Helper for formatting ID to 3 digits like in Emerald "001"
    const formattedId = String(pokemon.id).padStart(3, '0');

    // Emerald uses standard metric 
    const metricHeight = `${pokemon.height.toFixed(1)} m`;
    const metricWeight = `${pokemon.weight.toFixed(1)} kg`;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 font-vt323"
            onClick={onClose}
        >
            {/* Main Emerald Screen wrapper */}
            <div
                className="w-full max-w-[640px] bg-[#00dd88] emerald-bg-grid relative overflow-hidden flex flex-col shadow-2xl pb-4 border-4 border-[#222]"
                onClick={(e) => e.stopPropagation()}
                style={{ imageRendering: 'pixelated' }}
            >
                {/* --- TOP HEADER BAR --- */}
                <div className="flex bg-[#228800] border-b-[3px] border-[#000000] h-10 shadow-[0_3px_0_rgba(0,0,0,0.3)]">
                    {/* Left striped corner */}
                    <div className="w-16 h-full emerald-top-stripe"></div>

                    {/* Center text area */}
                    <div className="flex-1 flex items-center justify-between px-4">
                        <span className="text-white text-2xl tracking-wide pt-1 text-shadow-sm">Pokémon Registration Complete</span>

                        <button
                            onClick={onClose}
                            className="bg-[#000] text-[#00ff99] px-2 py-0 border-2 border-white/20 active:bg-white/20 text-xl tracking-wider hover:bg-[#333]"
                        >
                            [X] ESC
                        </button>
                    </div>

                    {/* Right striped corner */}
                    <div className="w-16 h-full emerald-top-stripe"></div>
                </div>

                {/* --- CENTRAL GREY BAND --- */}
                <div className="w-full bg-[#a0a098] border-y-[3px] border-[#000] mt-10 h-64 relative shadow-[0_0_10px_rgba(0,0,0,0.3)]">

                    {/* Ruler ticks on top and bottom of grey band */}
                    <div className="absolute top-0 left-0 right-0 h-2 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjYiIGZpbGw9IiMzMzMiIC8+PC9zdmc+')] opacity-50"></div>
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjYiIGZpbGw9IiMzMzMiLz48L3N2Zz4=')] opacity-50 bg-[center_bottom]"></div>

                    {/* SPRITE CONTEXT (Left overlapping band) */}
                    <div className="absolute left-4 top-[-20px] cursor-pointer group w-40 h-40 flex items-center justify-center z-20" onClick={playCry}>
                        <img
                            src={pokemon.image}
                            alt={pokemon.name}
                            className="w-full h-full object-contain filter drop-shadow-[2px_2px_0_rgba(0,0,0,0.3)] group-hover:drop-shadow-[2px_4px_0_rgba(0,0,0,0.5)] group-hover:-translate-y-1 transition-all"
                        />
                        <audio ref={audioRef} src={pokemon.cry} />
                    </div>

                    {/* WHITE INFO PANEL (Right) */}
                    <div className="absolute right-0 top-[-20px] w-[55%] bg-[#f8f8f8] emerald-border-box border-r-0 rounded-r-none z-10 pt-4 pb-2 pl-4 pr-6 flex flex-col shadow-[inset_2px_2px_0_#fff]">

                        {/* Black diagonal corner tab */}
                        <div className="absolute top-0 left-0 bg-[#000] w-16 h-4 transform -translate-x-[4px] -translate-y-[2px] skew-x-[-45deg] z-[-1] border-2 border-transparent"></div>
                        <div className="absolute top-0 left-0 bg-[#000] w-12 h-5 rounded-tl-sm skew-x-[-20deg] border-b-2 border-r-2 border-[#f8f8f8] flex items-center justify-center overflow-hidden">
                            <div className="w-[14px] h-[14px] bg-white rounded-full border-2 border-[#4caf50] relative ml-2">
                                <div className="absolute top-1/2 w-full h-[1px] bg-[#4caf50]"></div>
                            </div>
                        </div>

                        {/* ID and Name Header */}
                        <div className="flex items-center text-[#333] mb-1mt-2 border-b-2 border-gray-300 pb-1">
                            <div className="flex items-center bg-[#f8f8f8] px-1 py-0 rounded-l-md border-2 border-gray-300 mr-2 shadow-[1px_1px_0_#ccc]">
                                {/* Mini Pokeball */}
                                <div className="w-[14px] h-[14px] bg-white rounded-full border-[1.5px] border-[#cc3030] relative overflow-hidden flex items-center justify-center mr-1">
                                    <div className="absolute top-1/2 w-full h-[1.5px] bg-[#cc3030] -translate-y-1/2"></div>
                                    <div className="w-[4px] h-[4px] bg-white rounded-full border-[1px] border-[#cc3030] z-10"></div>
                                </div>
                                <span className="text-xl tracking-wide font-bold">{formattedId}</span>
                            </div>
                            <span className="text-3xl capitalize tracking-wide font-normal">{pokemon.name}</span>
                        </div>

                        {/* Genera Name (e.g., Seed Pokémon) */}
                        <div className="text-xl text-[#555] ml-8 mb-3">
                            {pokemon.genera}
                        </div>

                        {/* Middle Info Block: Footprint + Types */}
                        <div className="flex items-center justify-between pl-8 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNlMGUwZTAiIC8+PC9zdmc+')] p-2 rounded-sm mb-2">

                            {/* Fake Footprint Box */}
                            <div className="w-14 h-14 bg-white border-2 border-[#333] shadow-[1px_1px_0_#888] flex items-center justify-center relative -ml-16">
                                <div className="absolute -top-2 left-0 w-6 h-2 bg-[#ff5555]"></div>
                                {/* Simple footprint icon substitute using CSS shapes */}
                                <div className="w-4 h-6 bg-[#222] rounded-[50%_50%_40%_40%] relative">
                                    <div className="absolute -top-3 left-[2px] w-[5px] h-[5px] rounded-full bg-[#222]"></div>
                                    <div className="absolute -top-[14px] left-[6px] w-[5px] h-[5px] rounded-full bg-[#222]"></div>
                                    <div className="absolute -top-3 right-[2px] w-[5px] h-[5px] rounded-full bg-[#222]"></div>
                                </div>
                            </div>

                            {/* Type Pills */}
                            <div className="flex gap-1">
                                {pokemon.types.map(type => (
                                    <div
                                        key={type}
                                        className="border-2 border-[#666] bg-[#78C850] px-2 py-0 text-white uppercase text-lg shadow-[inset_1px_1px_0_rgba(255,255,255,0.4)]"
                                        style={{
                                            backgroundColor: type === 'grass' ? '#78C850' : type === 'poison' ? '#A040A0' : type === 'fire' ? '#F08030' : type === 'water' ? '#6890F0' : '#A8A878'
                                        }}
                                    >
                                        {type}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Height and Weight */}
                        <div className="flex flex-col text-2xl text-[#333] pl-2">
                            <div className="flex justify-between border-b-2 border-dotted border-[#ccc]">
                                <span className="text-[#666]">Height</span>
                                <span className="text-right w-24">{metricHeight}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#666]">Weight</span>
                                <span className="text-right w-24">{metricWeight}</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* --- BOTTOM DESCRIPTION BOX --- */}
                <div className="mt-8 mx-4 z-20">
                    <div className="bg-[#333] border-[3px] border-white shadow-[0_0_0_3px_#000] p-4 text-white text-2xl leading-[1.3] relative min-h-[100px]">
                        <p className="z-10 relative drop-shadow-md">
                            {pokemon.flavorText}
                        </p>
                    </div>
                </div>

            </div>
        </motion.div>
    );
};

export default PokemonModal;
