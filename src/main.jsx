import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import RootLayout from './RootLayout/RootLayout'
import Homepage from './pages/homepage/Homepage'
import PagesDashboard from './pages/pagesDashboard/PagesDashboard'
import BookDetail from './componenets/shared/BookDetails'
import ListedBooks from './pages/bookspage/ListedBooks'
import ReadBooksProvider from './componenets/context/readContext/ReadBooksProvider'
import WishlistContextProvider from './componenets/context/wishlist/WishlistContextProvider'
import NotFoundPage from './componenets/NotFoundPage'

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    errorElement: <NotFoundPage/>,
    children: [
      {
        index: true,
        Component: Homepage,
      },
      {
        path: "books",
        Component: ListedBooks,
      },
      {
        path: "book/:id",
        Component: BookDetail,
      },
      {
        path: "dashboard",
        Component: PagesDashboard,
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReadBooksProvider>
      <WishlistContextProvider>
        <RouterProvider router={router} />
      </WishlistContextProvider>
    </ReadBooksProvider>
  </StrictMode>,
)
