import { useContext, useState } from "react";
import { ReadBooksContext } from "../../componenets/context/readContext/ReadContext";
import { WishlistBooks } from "../../componenets/context/wishlist/WishlistBooks";
import ListData from "./List";
import { GoChevronDown } from "react-icons/go";

const ListedBooks = () => {
  const [activeTab, setActiveTab] = useState("read")
  const { readBooks } = useContext(ReadBooksContext)
  const { wishlisted } = useContext(WishlistBooks)
  const [sortingType, setSortingType] = useState("")
  const currentBooks = activeTab === "read" ? readBooks : wishlisted;
  const sortedBooks = [...currentBooks].sort((a, b) => {
    if (sortingType === "rating") return b.rating - a.rating;
    if (sortingType === "pages") return b.totalPages - a.totalPages;
    if (sortingType === "year") return b.yearOfPublishing - a.yearOfPublishing;
    return 0;
  });
  return (
    <div className="container mx-auto mt-10 space-y-6">
      <div className="p-8 bg-[#13131305] rounded-3xl">
        <h2 className="text-3xl font-bold text-center">Books</h2>
      </div>
      <div className="flex justify-center">
        <div className="dropdown dropdown-center">
          <div tabIndex={0} role="button" className="btn btn-primary m-1">
            Sort By <GoChevronDown />
          </div>
          <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li onClick={()=>setSortingType("rating")}><a>Rating</a></li>
            <li onClick={()=>setSortingType("pages")}><a>Number of pages</a></li>
            <li onClick={()=>setSortingType("year")}><a>Published year</a></li>
          </ul>
        </div>
      </div>
      <div className="space-y-5">

        <div className="tabs tabs-lift tab-xl w-full">
          <a className={`tab text-xl py-4 ${ activeTab === "read" ? "tab-active" :"" }`} onClick={()=>setActiveTab("read")}>Read Books</a>
          <a className={`tab text-xl py-4 ${activeTab === "wishlist" ? "tab-active" : ""}`} onClick={() => setActiveTab("wishlist")}>Wishlist Books</a>
        </div>
        <div className="space-y-5">
          {sortedBooks.length === 0 ? (
            <div className="mx-auto py-40 text-center">
              <h2 className="text-5xl font-bold">
                You haven't add any books here in this section
              </h2>
            </div>
          ) : (
            sortedBooks.map((book) => <ListData key={book.bookId} book={book} />)
          )}
        </div>
        {/* rad*/}
{/*         {activeTab === "read" && (
          <div className="space-y-5">
            {readBooks.length === 0 ? (
              <div className="mx-auto py-40 text-center">
                <h2 className="text-5xl font-bold">
                  You haven't add any books here in this section
                </h2>
              </div>
            ) : (
              readBooks.map((book) => <ListData book={book} />)
            )}
          </div>
        )} */}
        {/* wishlist*/}
{/*         {activeTab === "wishlist" && (
          <div className="space-y-5">
            {wishlisted.length === 0 ? (
              <div className="mx-auto py-40 text-center">
                <h2 className="text-5xl font-bold">
                  You haven't add any books here in this section
                </h2>
              </div>
            ) : (
              wishlisted.map((book) => <ListData book={book} />)
            )}
          </div>
        )} */}
      </div>
    </div>
  );
};

export default ListedBooks;
