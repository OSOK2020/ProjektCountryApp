import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function DetailView () {
    const { id } = useParams();

    const { addFavorite, removeFavorite, isFavorite } 
    = useContext(FavoritesContext);

    const favorite = isFavorite(id);

    const navigate = useNavigate();
    const [country, setCountry] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {

        const getCountry = async () => {

            const response = await fetch(
                "https://countries.dev/countries?fields=name,capital,population,subregion,flags,area,alpha3Code,currencies"
            );

            const data = await response.json();
            
            const foundCountry = data.find(
                country => country.alpha3Code === id
            );

            setCountry(foundCountry);

            setLoading(false);
        };

        getCountry();
    }, [id]);
    
    if (loading) {
        return <p>Loading...</p>;
    }

    if (!country) {
        return <p>Country not found</p>;
    }

    function handleFavorite() {
        if (favorite) {
            removeFavorite(id);
        } else {
            addFavorite(id);
        }
    }

    return (
        <>
            <button onClick={() => navigate(-1)}>
                Back
            </button>

            <button onClick={handleFavorite}>
                {favorite ? "Remove Favorite" : "Add Favorite"}
            </button>

            <h1>{country.name}</h1>
            <img src={country.flags.png} alt={country.name} />
            <p>Capital: {country.capital}</p>
            <p>Population: {country.population}</p>
            <p>Subregion: {country.subregion}</p>
            <p>Area: {country.area}</p>
            <p>Currency: {country.currencies[0].code}</p>
        </>
    )

};

export default DetailView