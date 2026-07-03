import { useState, useEffect, useRef } from "react";
import { Search, Loader2 } from "lucide-react";
import { geocodeSearch } from "../services/weatherApi.js";

export default function SearchBar({ onSelectLocation }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  const boxRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      try {
        setSearchLoading(true);
        const results = await geocodeSearch(query);
        setSuggestions(results);
        setShowSuggestions(true);
      } catch {
        setSuggestions([]);
      } finally {
        setSearchLoading(false);
      }
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  function handlePick(place) {
    onSelectLocation(place);
    setQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (suggestions.length > 0) handlePick(suggestions[0]);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative max-w-xl mx-auto flex items-center gap-3"
      ref={boxRef}
    >
      <div className="relative flex-1">
        <Search className="w-[18px] h-[18px] absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length >= 2 && setShowSuggestions(true)}
          placeholder="Search for a place..."
          aria-label="Search for a place"
          className="wx-input w-full py-3.5 pl-12 pr-4 text-sm sm:text-base"
        />

        {showSuggestions && (
          <div className="wx-card absolute left-0 right-0 mt-2 py-2 z-30 text-left shadow-xl overflow-hidden text-white">
            {searchLoading && (
              <div className="px-4 py-3 text-sm flex items-center gap-2 text-muted">
                <Loader2 className="w-4 h-4 animate-spin" /> Searching…
              </div>
            )}
            {!searchLoading && suggestions.length === 0 && (
              <div className="px-4 py-3 text-sm text-muted">No places found</div>
            )}
            {!searchLoading &&
              suggestions.map((place) => (
                <button
                  type="button"
                  key={place.id}
                  onClick={() => handlePick(place)}
                  className="wx-suggestion w-full text-left px-4 py-2.5 flex flex-col"
                >
                  <span className="font-medium text-sm">{place.name}</span>
                  <span className="text-xs text-muted">
                    {[place.admin1, place.country].filter(Boolean).join(", ")}
                  </span>
                </button>
              ))}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="wx-btn-primary px-6 py-3.5 font-semibold text-sm sm:text-base shrink-0"
      >
        Search
      </button>
    </form>
  );
}
