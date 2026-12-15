import { useParams } from "react-router-dom";

function DetailView () {
    const { id } = useParams();

    return (
        <>
            <h1>This is country {id}</h1>
        </>
    )

};

export default DetailView