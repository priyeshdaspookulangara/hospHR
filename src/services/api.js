import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost/api', // Assuming the php files are in an 'api' subdirectory
});

// Staff Management
export const getStaff = () => API.get('/get_staff.php');
export const addStaff = (staff) => API.post('/add_staff.php', staff, {
  headers: { 'Content-Type': 'multipart/form-data' },
});
export const updateStaff = (staff) => API.post('/update_staff.php', staff, {
  headers: { 'Content-Type': 'multipart/form-data' },
});
export const deleteStaff = (id) => API.post('/delete_staff.php', { id }, {
  headers: { 'Content-Type': 'multipart/form-data' },
});

export default API;
