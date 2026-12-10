import { useEffect, useState } from "react";

function Home() {

    const [countries, setCountries] = useState(null)

    useEffect(() => {

        const getCountries = async () => {


            const response = await fetch("https://countries.dev/countries?fields=name,capital,population,subregion,country,flag")
            const data = await response.json();
            setCountries(data);
        }

        getCountries();
    }, [])

    return (
        <>
            <h1>Countries</h1>

            {countries && countries.map((country) =>
                <div key={country.name}>

                    <img src={country.flags?.svg} alt={`Flag for ${country.name}`}></img>

                    <p>Name: {country.name} </p>
                    <p>Capital: {country.capital} </p>
                    <p>Population: {country.population} </p>
                    <p>Subregion: {country.subregion} </p>

                </div>
            )}
        </>
    )
};

export default Home;