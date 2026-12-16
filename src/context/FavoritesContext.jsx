import { createContext, useState } from "react";
export const FavoritesContext = createContext(null);

function FavoritesProvider ({ children }){
    
    const [favorites, setFavorites] = useState([]);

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