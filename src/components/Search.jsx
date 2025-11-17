import { useState, useEffect, useRef } from 'react';
import { addressSearchApi } from '../features/address-search/api.js';
import search from '/src/assets/search.svg';
import home from '/src/assets/home.svg';

function Search() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const searchRef = useRef(null);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowResults(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleInputChange = (e) => {
        const value = e.target.value;
        setQuery(value);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        if (value.length >= 3) {
            timeoutRef.current = setTimeout(() => {
                searchAddresses(value);
            }, 300);
        } else {
            setResults([]);
            setShowResults(false);
        }
    };

    const searchAddresses = async (searchQuery) => {
        try {
            setLoading(true);
            const data = await addressSearchApi.search(searchQuery);
            setResults(data || []);
            setShowResults(true);
        } catch (error) {
            console.error('Address search failed:', error);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    const handleResultClick = (result) => {
        setQuery(result.address);
        setShowResults(false);
        
        // Переход на страницу адреса
        if (result.id || result.address_id) {
            const addressId = result.id || result.address_id;
            window.location.href = `/api/v1/addresses/${addressId}`;
        } else {
            console.log('Selected address:', result);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            setShowResults(false);
        }
    };

    return (
        <div className="mb-6 flex flex-col items-center" ref={searchRef}>
            <div className="relative mb-2 w-full md:w-[70%] lg:w-[70%] xl:w-[70%] max-w-2xl">
                <img
                    src={search}
                    alt="Search"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-[20px] w-[20px] flex-shrink-0 z-10"
                />
                <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    placeholder="Введите адрес"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 bg-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
                />
                
                {showResults && (
                    <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 max-h-60 overflow-y-auto z-20">
                        {loading ? (
                            <div className="p-3 text-center text-gray-500">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mx-auto"></div>
                            </div>
                        ) : results.length > 0 ? (
                            results.map((result, index) => (
                                <div
                                    key={result.id || result.address_id || index}
                                    onClick={() => handleResultClick(result)}
                                    className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                                >
                                    <div className="text-sm font-medium">{result.address}</div>
                                    {result.coordinates && (
                                        <div className="text-xs text-gray-500">
                                            {result.coordinates.lat?.toFixed(6) || result.coordinates.latitude?.toFixed(6)}, {result.coordinates.lng?.toFixed(6) || result.coordinates.longitude?.toFixed(6)}
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : query.length >= 3 ? (
                            <div className="p-3 text-center text-gray-500 text-sm">
                                Адреса не найдены
                            </div>
                        ) : null}
                    </div>
                )}
            </div>
            
            <div className="flex items-center justify-center gap-2">
                <button
                    className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-lg hover:bg-gray-300 focus:outline-none focus:border-transparent"
                >
                    <img
                        src={home}
                        alt="Home"
                        className="h-[14px] w-[14px] flex-shrink-0"
                    />
                    <span className="text-xs">Проверить мой дом</span>
                </button>
                <button className="text-xs hover:text-blue-600">
                    Изменить адрес
                </button>
            </div>
        </div>
    )
}

export default Search;