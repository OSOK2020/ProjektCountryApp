import { createContext, useState, useEffect} from "react";
export const FavoritesContext = createContext(null);

function FavoritesProvider ({ children }){
    
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem("favorites");

        return saved ? JSON.parse(saved) : [];
    });

    function addFavorite (id) {
        if (favorites.includes(id)) return;
        setFavorites([...favorites, id])
    };

    function removeFavorite (id) {
        
        setFavorites(favorites.filter(favorite => favorite !== id));
    };

    function isFavorite (id) {
        return favorites.includes(id);
    };

    useEffect(() => {
        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );
    }, [favorites]);

    const value = {
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
    };

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
}

export default FavoritesProvider