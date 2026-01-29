import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const auraApi = {
  getTasks: async () => {
    const response = await apiClient.get('/aura/tasks');
    return response.data;
  },
  createTask: async (taskData: any) => {
    const response = await apiClient.post('/aura/tasks', taskData);
    return response.data;
  },
  getEnergy: async () => {
    const response = await apiClient.get('/aura/energy');
    return response.data;
  },
  updateEnergy: async (energyLevel: string) => {
    const response = await apiClient.patch('/aura/energy', { currentEnergy: energyLevel });
    return response.data;
  },
};

export default apiClient;
