import api from './api';

const requestService = {
  async getDashboardStats() {
    const response = await api.get('/requests/stats');
    return response.data;
  },

  async getRequests(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(
        ([, value]) => value !== undefined && value !== null && value !== ''
      )
    );
    const response = await api.get('/requests', { params: cleanParams });
    return response.data;
  },

  async getRequestById(id) {
    const response = await api.get(`/requests/${encodeURIComponent(id)}`);
    return response.data;
  },

  async createRequest(payload) {
    const hasFiles = Array.isArray(payload.files) && payload.files.length > 0;

    if (hasFiles) {
      const formData = new FormData();
      formData.append('requestType', payload.requestType);
      formData.append('subject', payload.subject);
      formData.append('description', payload.description);
      formData.append('product', JSON.stringify(payload.product));
      formData.append('additionalNotes', payload.additionalNotes || '');
      formData.append('contactInfo', JSON.stringify(payload.contactInfo));
      payload.files.forEach((file) => {
        formData.append('documents', file);
      });
      const response = await api.post('/requests', formData);
      return response.data;
    }

    const { files: _files, ...jsonPayload } = payload;
    const response = await api.post('/requests', jsonPayload);
    return response.data;
  },
};

export default requestService;
