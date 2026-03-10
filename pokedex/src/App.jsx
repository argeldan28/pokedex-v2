import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import SearchBar from './components/SearchBar';
import TypeFilters from './components/TypeFilters';
import PokemonGrid from './components/PokemonGrid';
import PokemonModal from './components/PokemonModal';
import { fetchPokemonData } from './services/api';
import './App.css';

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  // States for navbar scroll behavior
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchPokemonData(151);
        setPokemonList(data);
      } catch (err) {
        setError('Failed to load Pokémon data. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadPokemon();
  }, []);

  const filteredPokemon = useMemo(() => {
    return pokemonList.filter((pokemon) => {
      const matchesSearch = pokemon.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || pokemon.types.includes(selectedType);
      return matchesSearch && matchesType;
    });
  }, [pokemonList, searchQuery, selectedType]);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedPokemon) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedPokemon]);

  // Scroll handler for auto-hide navbar
  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        const currentScrollY = window.scrollY;

        // Se scendiamo più di 10px, nascondi. Se saliamo, mostra.
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }

        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  return (
    <div className="min-h-screen bg-emerald-50 dark:bg-emerald-950 text-gray-900 dark:text-emerald-100 transition-colors duration-300 font-sans">
      <header className={`fixed top-0 left-0 right-0 z-50 bg-emerald-600 dark:bg-emerald-800 text-white p-1 sm:px-4 sm:py-2 shadow-lg border-b-4 border-emerald-900 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="container mx-auto flex items-center justify-between gap-4">
          {/* Sinistra: Logo e Titolo */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/98/International_Pok%C3%A9mon_logo.svg"
              alt="Pokémon Logo"
              className="h-8 sm:h-12 drop-shadow-md"
            />
            <div className="hidden md:flex items-center gap-1 opacity-80">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4H20V20H4V4Z" fill="#CC4444" stroke="currentColor" strokeWidth="1.5" />
                <path d="M4 4H12V20H4V4Z" fill="#AA3333" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="text-red-100 font-bold tracking-tighter uppercase text-[10px] leading-none">
                Pokedéx
              </span>
            </div>
          </div>

          {/* Destra: SearchBar compatta */}
          <div className="flex-1 max-w-lg">
            <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pb-12 w-full max-w-full pt-20 sm:pt-24">
        <TypeFilters selectedType={selectedType} onTypeSelect={setSelectedType} />

        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <div className="relative w-16 h-16 animate-spin rounded-full overflow-hidden border-4 border-gray-800 shadow-xl">
              <div className="absolute inset-0 bg-red-500 h-1/2 border-b-2 border-gray-800"></div>
              <div className="absolute bottom-0 inset-x-0 bg-white h-1/2"></div>
              <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-white border-4 border-gray-800 rounded-full -translate-x-1/2 -translate-y-1/2 z-10"></div>
              <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-gray-200 border border-gray-400 rounded-full -translate-x-1/2 -translate-y-1/2 z-20"></div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 dark:bg-red-900/30 border-l-4 border-red-500 text-red-700 dark:text-red-400 p-6 rounded-lg my-8 max-w-3xl mx-auto text-center" role="alert">
            <p className="font-bold text-lg">Error</p>
            <p>{error}</p>
          </div>
        )}

        {!isLoading && !error && (
          <PokemonGrid pokemonList={filteredPokemon} onPokemonClick={setSelectedPokemon} />
        )}
      </main>

      <AnimatePresence>
        {selectedPokemon && (
          <PokemonModal
            pokemon={selectedPokemon}
            onClose={() => setSelectedPokemon(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
