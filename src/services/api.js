const API_BASE_URL = 'http://localhost:5000/api';

const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

const setAuthToken = (token) => {
  localStorage.setItem('authToken', token);
};

const removeAuthToken = () => {
  localStorage.removeItem('authToken');
};

const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const authAPI = {
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  
  getProfile: () => apiRequest('/auth/profile'),
};

export const workoutAPI = {
  getWorkouts: () => apiRequest('/workouts'),
  
  createWorkout: (workoutData) => apiRequest('/workouts', {
    method: 'POST',
    body: JSON.stringify(workoutData),
  }),
  
  getWorkout: (id) => apiRequest(`/workouts/${id}`),
  
  updateWorkout: (id, workoutData) => apiRequest(`/workouts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(workoutData),
  }),
  
  deleteWorkout: (id) => apiRequest(`/workouts/${id}`, {
    method: 'DELETE',
  }),
  
  getStats: () => apiRequest('/workouts/stats'),
};

export const walkAPI = {
  getWalks: () => apiRequest('/walks'),
  
  createWalk: (walkData) => apiRequest('/walks', {
    method: 'POST',
    body: JSON.stringify(walkData),
  }),
  
  getTodayWalk: () => apiRequest('/walks/today'),
  
  updateWalk: (id, walkData) => apiRequest(`/walks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(walkData),
  }),
};

export { getAuthToken, setAuthToken, removeAuthToken };