import { getToken } from '../utils/tokenStorage';


const API_URL = 'https://api.github.com';


export const getUserInfo = async () => {
  const token = await getToken();
  const response = await fetch(`${API_URL}/user`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.json();
};


export const getRepos = async (page = 1) => {
  const token = await getToken();
  const response = await fetch(`${API_URL}/user/repos?page=${page}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.json();
};

export const getRepoDetails = async (repoId) => {
  const token = await getToken();
  const response = await fetch(`https://api.github.com/repos/${repoId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Erro ao obter os detalhes do repositório');
  }

  return response.json();
};

export const getRepoIssues = async (owner, repo) => {
  try {
    const token = await getToken(); 
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/issues`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Erro ao listar issues:", errorData);
      throw new Error(`Erro ao listar issues: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erro ao listar issues:", error);
    throw error;
  }
};


export const getIssueDetails = async (owner, repo, issueId) => {
  try {
    const token = await getToken(); 
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/issues/${issueId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Erro ao buscar detalhes da issue:", errorData);
      throw new Error(`Erro ao buscar detalhes da issue: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar detalhes da issue:", error);
    throw error;
  }
};


export const createIssue = async (repoOwner, repoName, title, body) => {
  try {
    const token = await getToken();
    const url = `https://api.github.com/repos/${repoOwner}/${repoName}/issues`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: title,
        body: body,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Erro ao criar issue:', errorData);
      throw new Error(errorData.message || 'Erro desconhecido');
    }

    const data = await response.json();
    console.log('Issue criada com sucesso:', data);
    return data;
  } catch (error) {
    console.error('Erro ao criar issue:', error);
    throw error;
  }
};

export const updateIssueState = async (owner, repo, issueNumber, state) => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_URL}/repos/${owner}/${repo}/issues/${issueNumber}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ state }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Erro ao atualizar estado da issue:', errorData);
      throw new Error(errorData.message || 'Erro desconhecido');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao atualizar estado da issue:', error);
    throw error;
  }
};

