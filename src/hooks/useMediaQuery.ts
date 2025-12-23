// src/hooks/useMediaQuery.ts
import { useState, useEffect } from 'react';

const useMediaQuery = (query: string): boolean => {
    const [matches, setMatches] = useState(false);
    
    useEffect(() => {
        const media = window.matchMedia(query);
        
        // Устанавливаем начальное значение
        setMatches(media.matches);
        
        const listener = (event: MediaQueryListEvent) => {
            setMatches(event.matches);
        };
        
        // Современный способ
        if (media.addEventListener) {
            media.addEventListener('change', listener);
            return () => media.removeEventListener('change', listener);
        } else {
            // Для старых браузеров
            media.addListener(listener);
            return () => media.removeListener(listener);
        }
    }, [query]);
    
    return matches;
};

export default useMediaQuery;