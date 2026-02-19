import {useEffect, useState} from "react"
import axios from "axios";

function useFetch(url){
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading]= useState(true);

  useEffect(() => {
    let fetchApi = async () => {
      try {
        // const res = await fetch(url);
        let response =await axios.get(url);
        console.log(response.data)
        // if (!res.ok) {
        //   throw new Error("Failed to fetch products");
        // }
        // const data = await res.json();
        setProducts(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, [url]);
  return {products, error, loading};
}

export default useFetch;