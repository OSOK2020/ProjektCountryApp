import { useEffect, useState } from "react";

const API_URL = "https://countries.dev/countries?fields=name,capital,population,subregion,country,flag"


function Home () {

const [items, setItems] = useState()


useEffect (() => {

fetch("https://countries.dev/countries?fields=name,capital,population,subregion,country,flag")



})







}


export default Home;