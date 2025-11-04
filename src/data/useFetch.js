import { useEffect, useState } from "react";

function useFetch(url) {
    const [data, setData] = useState([]); // Domyślny stan to pusta tablica
    
    useEffect(() => {
        // Funkcja fetch jest asynchroniczna
        fetch(url)
        .then((res) => res.json())
        .then((data) => setData(data));
    },[url]); // Efekt uruchomi się ponownie tylko, gdy zmieni się 'url'

    return [data];
}

export default useFetch;