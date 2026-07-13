import { useEffect } from 'react';
import { ReadBooksContext } from './ReadContext';
import { useState } from 'react';

const ReadBooksProvider = ({children}) => {
  const [readBooks, setReadBooks] = useState(() => {
    const saved = localStorage.getItem("readBooks");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("readBooks", JSON.stringify(readBooks));
  }, [readBooks]);
  const data = { readBooks, setReadBooks }
  return (
    <ReadBooksContext value={data}>
      {children}
    </ReadBooksContext>
  );
};

export default ReadBooksProvider;
