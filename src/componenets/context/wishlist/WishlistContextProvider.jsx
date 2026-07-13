import { useState } from "react";
import { WishlistBooks } from "./WishlistBooks";
import { useEffect } from "react";

const WishlistContextProvider = ({children}) => {
  const [wishlisted, setWishlisted] = useState(() => {
    const saved = localStorage.getItem("wishlisted");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlisted", JSON.stringify(wishlisted));
  }, [wishlisted]);
  const data = { wishlisted, setWishlisted }
  return (
    <WishlistBooks value={data}>{ children }</WishlistBooks>
  );
};

export default WishlistContextProvider;
