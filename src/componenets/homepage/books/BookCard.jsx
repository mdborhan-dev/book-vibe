import { FaStar } from "react-icons/fa6";
import { Link } from "react-router";

const BookCard = ({ book }) => {

  return (
    <Link to={`/book/${book.bookId}`} className="p-6 rounded-md shadow-md space-y-4 ">
      <div className="imageSect bg-[#F3F3F3] p-10 rounded-xl">
        <img className="h-56 mx-auto" src={book.image} alt={book.bookName} />
      </div>
      <div className="infoSect space-y-2">
        <div className="flex justify-start items-center gap-3">
          {
            book.tags.map(tag => <div className="badge badge-soft badge-success">{tag}</div>)
          }
        </div>
        <h3 className="text-3xl font-semibold playfair-display-font">{book.bookName}</h3>
        <p>{ book.author }</p>
        <div className="divider"></div>
        <div className="flex justify-between">
          <span>{ book.category }</span>
          <span className="flex items-center gap-2">{book.rating} <FaStar /></span>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
