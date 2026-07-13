import Banner from "../../componenets/homepage/Banner/Banner";
import BooksHome from "../../componenets/homepage/books/BooksHome";

const Homepage = () => {
  return (
    <div className="container mx-auto">
      <Banner />
      <BooksHome/>
    </div>
  );
};

export default Homepage;
