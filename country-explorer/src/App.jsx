import {useEffect, useState} from 'react'
import SearchBar from './components/SearchBar'
import CountryList from './components/CountryList'

function App() {

  let [countries,setCountries]=useState([])
  let [allCountries, setAllCountries] = useState([]);
  let [loading,setLoading]=useState(false)
  let [error,setError]=useState(null)

  useEffect(() => {
    async function getData() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch");
        }

        const data = await res.json();
        setCountries(data);
        setAllCountries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getData();
  }, []);

  const handleSearch = (query) => {
    if (!query) {
      setCountries(allCountries);
      return;
    }

    const filtered = allCountries.filter((country) =>
      country.name.common.toLowerCase().includes(query.toLowerCase())
    );

    setCountries(filtered);
  };

  if(loading===true){
    return <p className='text-center text-2xl text-blue-500'>Loading...</p>
  }
  if(error!==null){
    return <p className='text-center text-2xl text-red-500'>{error.message}</p>
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-6">
         Country Explorer
      </h1>

      <SearchBar onSearch={handleSearch} />
      <CountryList countries={countries} />
    </div>
  )
}

export default App



