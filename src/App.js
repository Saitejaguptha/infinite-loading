import { useEffect, useRef, useState } from "react";
import Products from "./components/Products";

function App() {
  const LIMIT = 10;

  const [products, setProducts] = useState([]);
  const [pages, setPages] = useState(1);
  const isFecting = useRef(false);

  useEffect(() => {
    const fetchDetails = async function () {
      try {
        const response = await fetch(
          `https://dummyjson.com/products?limit=${LIMIT}&skip=${
            (pages - 1) * LIMIT
          }`
        );

        const data = await response.json();

        setProducts((prev) => [...prev, ...data.products]);
      } catch (error) {
        console.log(error.message);
      } finally {
        isFecting.current = false;
      }
    };
    fetchDetails();
  }, [pages]);

  const scrollfunction = () => {
    const scrolled = window.scrollY;
    const viewPortHeight = window.innerHeight;
    const totalHeight = document.documentElement.scrollHeight;

    if (scrolled + viewPortHeight >= totalHeight - 500 && !isFecting.current) {
      isFecting.current = true;
      setPages((prevpages) => prevpages + 1);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", scrollfunction);
    return () => {
      window.removeEventListener("scroll", scrollfunction);
    };
  }, []);

  return (
    <div>
      {products.map((p) => (
        <Products productlist={p} key={p.id} />
      ))}
    </div>
  );
}

export default App;
