import { useEffect, useState } from 'react';

// Starts with the year the page was built, so the first render matches the saved HTML
export const useYear = () => {
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return year;
};
