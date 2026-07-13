import { CiLocationOn } from "react-icons/ci";
import { RxPeople } from "react-icons/rx";
import { HiOutlineBookOpen } from "react-icons/hi";
import { useNavigate } from "react-router";


const ListData = ({ book }) => {
  const navigate = useNavigate()

  return (
    <div key={book.bookId} className="flex justify-start gap-6 shadow-md rounded-xl p-4">
      <div className="bg-gray-100 rounded-xl py-8 px-16 flex items-center justify-center">
         <img
           src={book.image}
           alt={book.bookName}
           className="shadow-lg w-34"
         />
      </div>
      <div className="flex flex-col justify-evenly">
          <h3 className="text-3xl font-bold playfair-display-font">{book.bookName}</h3>
          <p className="text-lg ">By: {book.author}</p>
        {/* tag and year of pulishing*/}
        <div className="flex gap-5 items-center justify-start">
          <p className="text-lg"><strong>Tag</strong></p>
          {book.tags.map((tag, index) => (
            <div key={index} className="badge badge-soft badge-success">{tag}</div>
          ))}
          <p className="flex gap-1 text-[#13131380] text-lg items-center"><CiLocationOn /> Year of Publishing: { book.yearOfPublishing }</p>
        </div>
        <div className="flex flex-col ">
          <div className="flex gap-5 items-center justify-start">
            <p className="flex gap-2 text-[#13131380] text-lg items-center"><RxPeople /> Publisher: {book.publisher}</p>
            <p className="flex gap-2 text-[#13131380] text-lg items-center"><HiOutlineBookOpen /> Pages: {book.totalPages}</p>
          </div>
          <div className="divider"></div></div>
        <div className="flex gap-4 items-center justify-between">
          <div className="badge badge-soft badge-primary text-lg p-5 rounded-full">Catergory: { book.category }</div>
          <div className="badge badge-soft badge-warning text-lg p-5 rounded-full">Rating: { book.rating }</div>
          <button className="btn btn-primary " style={{ "border-radius": "calc(infinity * 1px)" }}
            onClick={() => { navigate(`/book/${book.bookId}`)}}
          >View Details</button>
        </div>
      </div>
    </div>
  );
};

export default ListData;
