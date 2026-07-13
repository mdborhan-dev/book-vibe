import { useParams } from "react-router";
import useBooks from "../../hooks/useBooks";
import { HashLoader } from "react-spinners";
import { useContext } from "react";
import { ReadBooksContext } from "../context/readContext/ReadContext";
import { WishlistBooks } from "../context/wishlist/WishlistBooks";
import { toast } from "react-toastify";
// import { FaAutoprefixer } from "react-icons/fa6";

const BookDetail = () => {
  const { id } = useParams()
  const { readBooks, setReadBooks } = useContext(ReadBooksContext)
  const {wishlisted, setWishlisted} = useContext(WishlistBooks)
  // console.log(readBooks,"read")
  const { books, loading } = useBooks()
  const expectedBook = books.find((book)=>String(book.bookId) === id)
  if (loading) {
    <HashLoader className="mx-auto col-span-3" color="#23BE0A" />
    }
  if (!expectedBook) {
     return (
       <div className="flex items-center justify-center p-20">
         <p className="text-xl font-semibold">Book not found.</p>
       </div>
     );
   }
  const handleRead = (expectedBook) => {
    const alreadyExists = readBooks.find((book) => book.bookId === expectedBook.bookId);

    if (alreadyExists) {
      toast.error("Book already read", {
        position: 'top-center',
      }
          )
      return;
    }

    setReadBooks([...readBooks, expectedBook]);
    toast.success('Book Read', {
          position: 'top-center',
        });
  };
  const handleWishlist = (expectedBook) => {
    const alreadyExists = wishlisted.find((book) => book.bookId === expectedBook.bookId);

    if (alreadyExists) {
      toast.error("Book already in Wishlist ", {
        position: 'top-center',
      }
          )
      return;
    }

    setWishlisted([...wishlisted, expectedBook]);
    toast.success('Book Wishlisted', {
          position: 'top-center',
        });

}

  return (
    <div className="container mx-auto my-10 h-[50vh] grid grid-cols-2 gap-4 p-7 justify-around">
      <div className="bg-gray-100 rounded-xl p-10 flex items-center justify-center h-full">
         <img
           src={expectedBook.image}
           alt={expectedBook.bookName}
           className="w-84 rounded-md shadow-lg"
         />
       </div>
      <div className="flex flex-col space-y-2">
        <div className="space-y-3">
          <h3 className="text-5xl font-bold playfair-display-font">{expectedBook.bookName}</h3>
          <p className="text-xl "><strong>By:</strong> {expectedBook.author}</p>
        </div>

        <div className="divider"></div>

        <p className="text-xl">{expectedBook.category}</p>

        <div className="divider"></div>

        {/* review and tag */}
        <div className="space-y-4">
          <p className="leading-6"><strong>Review: </strong>{expectedBook.review}</p>

          <div className="flex gap-3 items-center justify-start">
            <p><strong>Tag</strong></p>
            {expectedBook.tags.map((tag, index) => (
              <div key={index} className="badge badge-soft badge-success">{tag}</div>
            ))}
          </div>

          <div className="divider"></div>

          {/* name and info */}
          <table className="border-none">
            <tbody>
              <tr className="border-none">
                <td className="pr-4 py-1">Number of Pages:</td>
                <td className="font-bold py-1">{expectedBook.totalPages}</td>
              </tr>
              <tr className="border-none">
                <td className="pr-4 py-1">Publisher:</td>
                <td className="font-bold py-1">{expectedBook.publisher}</td>
              </tr>
              <tr className="border-none">
                <td className="pr-4 py-1">Year of Publishing:</td>
                <td className="font-bold py-1">{expectedBook.yearOfPublishing}</td>
              </tr>
              <tr className="border-none">
                <td className="pr-4 py-1">Rating:</td>
                <td className="font-bold py-1">{expectedBook.rating}</td>
              </tr>
            </tbody>
          </table>

          <div className="flex gap-3 pt-2">
            <button className="btn btn-ghost p-6 border border-gray-600 text-lg" onClick={()=>handleRead(expectedBook)}>Mark as Read</button>
            <button className="btn btn-info p-6 text-lg text-white" onClick={()=>handleWishlist(expectedBook)}>Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default BookDetail;
