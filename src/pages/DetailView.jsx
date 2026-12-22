import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function DetailView() {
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

        <main className="detail-page">

            <div className="detail-actions">
                <button className="back-button" onClick={() => navigate(-1)}>
                    Back
                </button>

                <button className="favorite-button" onClick={handleFavorite}>
                    {favorite ? "Remove Favorite" : "Add Favorite"}
                </button>
            </div>

            <div className="detail-card">
                <h1 className="detail-title">{country.name}</h1>

                <img
                    className="detail-flag"
                    src={country.flags.png}
                    alt={country.name}
                />

                <div className="detail-info">
                    <p>Capital: {country.capital}</p>
                    <p>Population: {country.population}</p>
                    <p>Subregion: {country.subregion}</p>
                    <p>Area: {country.area}</p>
                    <p>Currency: {country.currencies[0].code}</p>
                </div>
            </div>

        </main>
    );
};

export default DetailView