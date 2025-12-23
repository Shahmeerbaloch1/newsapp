import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
let useFetch = () => {
  let [category, setCategory] = useState([]);
  let [loading, setLoading] = useState(false);
  useEffect(() => {
    async function fetchCategory() {
      try {
        setLoading(true);
        const response = await axios.get(import.meta.env.VITE_CATE_URL, {
          withCredentials: true,
        });
        setCategory(response.data.getAll);
        setLoading(false);
      } catch (error) {
        toast.error(`${error.response.data.message}`);
      } finally {
        setLoading(false);
      }
    }
    fetchCategory();
  }, []);

  return { category, loading, setLoading };
};
export default useFetch;
