import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;

// API Endpoints
export const authApi = {
  login: (data: any) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

export const studentsApi = {
  getAll: (groupId?: string) => api.get('/students', { params: { groupId } }),
  getOne: (id: string) => api.get(`/students/${id}`),
  getProfile: (id: string) => api.get(`/students/${id}/profile`),
  create: (data: any) => api.post('/students', data),
  update: (id: string, data: any) => api.put(`/students/${id}`, data),
  delete: (id: string) => api.delete(`/students/${id}`),
  registerFace: (id: string, imageBase64: string) => api.put(`/students/${id}/face-vector`, { imageBase64 }),
};

export const groupsApi = {
  getAll: () => api.get('/groups'),
  getOne: (id: string) => api.get(`/groups/${id}`),
  create: (data: any) => api.post('/groups', data),
  update: (id: string, data: any) => api.put(`/groups/${id}`, data),
  createLesson: (groupId: string, data: any) => api.post(`/groups/${groupId}/lessons`, data),
  getLessons: (id: string) => api.get(`/groups/${id}/lessons`),
};

export const attendanceApi = {
  markManual: (data: any) => api.post('/attendance/manual', data),
  getStudent: (id: string, from?: string, to?: string) => api.get(`/attendance/student/${id}`, { params: { from, to } }),
  getHeatmap: (id: string, year: number) => api.get(`/attendance/heatmap/${id}`, { params: { year } }),
  getGroup: (groupId: string, lessonId?: string) => api.get(`/attendance/group/${groupId}`, { params: { lessonId } }),
};

export const paymentApi = {
  getAll: (studentId?: string) => api.get('/payment', { params: { studentId } }),
  getHistory: (id: string) => api.get(`/payment/history/${id}`),
  getMonthly: (groupId: string, month: number, year: number) => api.get(`/payment/monthly/${groupId}`, { params: { month, year } }),
  create: (data: any) => api.post('/payment', data),
};

export const homeworkApi = {
  getByGroup: (groupId: string) => api.get(`/homework/group/${groupId}`),
  getStudentHomeworks: (id: string) => api.get(`/homework/student/${id}`),
  create: (data: any) => api.post('/homework', data),
  updateSubmission: (hwId: string, studentId: string, data: any) => api.put(`/homework/${hwId}/student/${studentId}`, data),
};

export const ratingApi = {
  getGroup: (groupId: string) => api.get(`/rating/group/${groupId}`),
};
