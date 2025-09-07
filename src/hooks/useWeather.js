// import { useState, useEffect } from 'react';

// function useWeather(city) {
//     const [weather, setWeather] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);   
    
//     const API_KEY = "b846352e7e0d7c8ba3e145b8238704d2";

//     useEffect(() => {
//         if (!city) return;

//         const controller = new AbortController(); //  to cancel old requests if multiple requests are made
//         const signal = controller.signal;

//         setLoading(true);
//         setError(""); 
//         setWeather(null);

//         fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`, 
//             { signal }
//         )
//         .then(response => {
//             if (response.ok) {
//                 return response.json();
//             } else if (response.status === 404) {
//                 throw new Error('City not found. Please try again.');
//             } else {
//                 throw new Error('Server error. Please try again later.');
//             }
//         })
//         .then((data) => {
//             setWeather(data);
//         })
//         .catch((error) => {
//             if (error.name !== 'AbortError') { // Ignore abort errors
//                 setError(error.message || "Network error. Check your connection.");
//             }
//         })
//         .finally(() => {
//             setLoading(false);
//         });

//         return () => {
//             controller.abort(); // Cancel the fetch on cleanup
//         }   
//     }, [city]);

//     return { weather, loading, error };
// } 

// export default useWeather;

import useFetch from "./useFetch";

function useWeather(city) {
    const API_KEY = "b846352e7e0d7c8ba3e145b8238704d2";
    const url = city 
        ? `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric` 
        : null;
    const { data, loading, error } = useFetch(url);
    return { weather:data, loading, error };
}

export default useWeather;