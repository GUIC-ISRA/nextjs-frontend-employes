// src/services/employerService.js

import axios from 'axios';
import API_BASE_URL from '../config';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getEmployers = async () => {
  const response = await api.get('/employers');
  return response.data;
};

export const getEmployer = async (id) => {
  const response = await api.get(`/employers/${id}`);
  return response.data;
};

export const addEmployer = async (data) => {
  const response = await api.post('/employers', data);
  return response.data;
};

export const updateEmployer = async (id, data) => {
  const response = await api.put(`/employers/${id}`, data);
  return response.data;
};

export const deleteEmployer = async (id) => {
  const response = await api.delete(`/employers/${id}`);
  return response.data;
};
