import './App.css';
import React, { useEffect, useState } from 'react';
import * as d3 from 'd3';
import Treemap from './Treemap';

const DATASETS = {
  videogames: {
    url: 'https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/video-game-sales-data.json',
    title: 'Video Game Sales',
    description: 'Top 100 Most Sold Video Games Grouped by Platform'
  },
  movies: {
    url: 'https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/movie-data.json',
    title: 'Movie Sales',
    description: 'Top 100 Highest Grossing Movies Grouped by Genre'
  },
  kickstarter: {
    url: 'https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/kickstarter-funding-data.json',
    title: 'Kickstarter Funding',
    description: 'Top 100 Most Pledged Kickstarter Campaigns Grouped by Category'
  }
};


function App() {

  const [data, setData] = useState(null);
  const [datasetKey, setDatasetKey] = useState('videogames');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchData = async() => {

      try {
        setLoading(true);
        const response = await d3.json(DATASETS[datasetKey].url);
        setData(response);
        setError(null);
      } catch (error) {
        setError("Erro ao carregar os dados da API");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [datasetKey]);

  return (
    <>
      <nav id='navbar'>
        <button onClick={() => setDatasetKey('videogames')}>Video Game Data Set </button>
        |
        <button onClick={() => setDatasetKey('movies')}> Movie Data Set </button>
        |
        <button onClick={() => setDatasetKey('kickstarter')}> Kicstarter Data Set </button>
      </nav>

      <main id='main'>
        <h1 id='title'>{DATASETS[datasetKey].title}</h1>
        <div id='description'>{DATASETS[datasetKey].description}</div>

        {loading && <p>Carregando dados...</p>}
        {error && <p style={{color: 'red'}}>{error}</p>}

        {!loading && data && <Treemap data={data}/>}
      </main>
    </>
  );
}

export default App;
