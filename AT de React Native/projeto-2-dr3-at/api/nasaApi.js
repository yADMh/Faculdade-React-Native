import { useState, useEffect } from 'react';

const usarNasaImagens = (query = 'earth') => {
  const [images, setarImagem] = useState([]);
  const [carregamento, setarCarregamento] = useState(false);

  useEffect(() => {
    const fetchImagem = async () => {
      setarCarregamento(true);
      try {
        const response = await fetch(`https://images-api.nasa.gov/search?q=${query}&page=1`);
        const data = await response.json();
        setarImagem(data.collection.items);
      } catch (error) {
        console.error('Error fetching images:', error);
      }
      setarCarregamento(false);
    };
    fetchImagem();
  }, [query]);

  return { images, carregamento };
};

export default usarNasaImagens;
