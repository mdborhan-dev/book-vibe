import useBooks from "../../../hooks/useBooks";
import { HashLoader } from "react-spinners";
import BookCard from "./BookCard";

const BooksHome = () => {
  const { books, loading } = useBooks();
  // console.log(books,loading)
  return (
    <div className="space-y-7 my-10">
      <h2 className="text-center text-4xl font-bold">Boooks</h2>
      <div className="grid grid-cols-3 gap-7">
        { loading ? <HashLoader className="mx-auto col-span-3" color="#23BE0A" /> :
          books.map((book)=><BookCard book={book} key={book.bookId} />)
        }

      </div>
    </div>
  );
};

export default BooksHome;
