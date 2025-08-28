const BASE_URL = 'https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata';


export const listarMoedas = async () => {
  try {
    const response = await fetch(`${BASE_URL}/Moedas?$top=100&$format=json`);
    if (!response.ok) {
      throw new Error('Erro ao buscar a lista de moedas.');
    }
    const data = await response.json();
    return data.value; 
  } catch (error) {
    console.error('Erro em listarMoedas:', error);
    return [];
  }
};

export const obterCotacaoMoeda = async (codigoMoeda, data) => {
  try {
    const url = `${BASE_URL}/CotacaoMoedaDia(moeda=@moeda,dataCotacao=@dataCotacao)?@moeda='${codigoMoeda}'&@dataCotacao='${data}'&$top=1&$format=json`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Erro ao buscar a cotação da moeda.');
    }
    const dataCotacao = await response.json();
    return dataCotacao.value[0] || null;
  } catch (error) {
    console.error('Erro em obterCotacaoMoeda:', error);
    return null;
  }
};
