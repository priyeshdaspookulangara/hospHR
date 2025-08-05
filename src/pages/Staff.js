import React, { useState, useEffect } from 'react';
import StaffList from '../components/StaffList';
import AddStaffForm from '../components/AddStaffForm';
import EditStaffForm from '../components/EditStaffForm';
import { getStaff, addStaff, updateStaff, deleteStaff } from '../services/api';

const Staff = () => {
  const [staff, setStaff] = useState([]);
  const [editingStaff, setEditingStaff] = useState(null);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await getStaff();
      setStaff(response.data);
    } catch (error) {
      console.error('Error fetching staff:', error);
    }
  };

  const handleAdd = async (newStaff) => {
    try {
      await addStaff(newStaff);
      fetchStaff();
    } catch (error) {
      console.error('Error adding staff:', error);
    }
  };

  const handleUpdate = async (updatedStaff) => {
    try {
      await updateStaff(updatedStaff);
      setEditingStaff(null);
      fetchStaff();
    } catch (error) {
      console.error('Error updating staff:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStaff(id);
      fetchStaff();
    } catch (error) {
      console.error('Error deleting staff:', error);
    }
  };

  return (
    <div>
      <h1>Staff Management</h1>
      <div className="my-4">
        <h2>Add New Staff</h2>
        <AddStaffForm onAdd={handleAdd} />
      </div>
      <div className="my-4">
        <h2>Staff List</h2>
        <StaffList staff={staff} onEdit={setEditingStaff} onDelete={handleDelete} />
      </div>
      {editingStaff && (
        <EditStaffForm staff={editingStaff} onUpdate={handleUpdate} />
      )}
    </div>
  );
};

export default Staff;
