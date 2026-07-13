import { useEffect, useState } from 'react';

const useBooks = () => {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch('/booksData.json')
            const data = await res.json()
            setBooks(data)
            setLoading(false)
        }
        fetchData()
    }, [])
    return { books, loading }
};

export default useBooks;
