import axios from 'axios';
const API_URL = 'http://localhost:8080/api/generations';

export const getGenerations = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching generations:', error);
    throw error;
  }
};

export const createGeneration = async (prompt, sessionId) => {
  try {
    const response = await axios.post(API_URL, { prompt, sessionId });
    return response.data;
  } catch (error) {
    console.error('Error creating generation:', error);
    throw error;
  }
};

export const starGeneration = async (id) => {
  try {
    const response = await axios.put(`${API_URL}/${id}/star`);
    return response.data;
  } catch (error) {
    console.error('Error starring generation:', error);
    throw error;
  }
};

export const updateGeneration = async (id, generatedCode, sessionId) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, { generatedCode, sessionId });
    return response.data;
  } catch (error) {
    console.error('Error updating generation:', error);
    throw error;
  }
};