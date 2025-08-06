import './App.css';
import React, { useEffect, useState } from 'react';
import * as d3 from 'd3';
import Treemap from './Treemap';

const GAMESDATA = 'https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/video-game-sales-data.json';

function App() {

  const [gamesData, setGamesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchData = async() => {

      try {
        const gamesDataResponse = await d3.json(GAMESDATA);
        console.log(gamesDataResponse); // { name, children[{ name, category, value }] }

        if (!gamesDataResponse) {
          setError("Não foi possivel carregar os dados da API");
        } else {
          setGamesData(gamesDataResponse);
        }
      } catch (error) {
        setError("Erro ao carregar os dados da API");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <nav id='navbar'>
        <a href="?data=videogames">Video Game Data Set </a>
        |
        <a href="?data=movies"> Movie Data Set </a>
        |
        <a href="?data=KickStarter Data Set"> Kicstarter Data Set </a>
      </nav>

      <main id='main'>

        <h1>Video Game Sales</h1>
        <div id='description'>Top 100 Most Sold Video Games Grouped by Platform</div>

        {loading && <p>Carregando dados...</p>}
        {error && <p style={{color: 'red'}}>{error}</p>}

        {gamesData && <Treemap data={gamesData}/>}

      </main>
    </>
  );
}

export default App;
