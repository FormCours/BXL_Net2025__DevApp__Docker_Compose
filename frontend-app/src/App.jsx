import { useState } from 'react'
import './App.css'
import webapiService from './services/webapi.service'

function App() {

  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const handleLoadNumberFromAPI = () => {
    setLoading(true);

    webapiService.getNumber()
      .then((nb) => {
        setData(nb);
        setLoading(false);
      })
  }

  return (
    <>
      <h1>Demo - Docker Compose</h1>
      <button onClick={handleLoadNumberFromAPI}>Load number...</button>
      {isLoading ? (
        <p>Chargement...</p>
      ) : data != null && (
        <p>Le resultat est : {data}</p>
      )}
    </>
  )
}

export default App
