import React, { useState } from 'react';

const AddStaffForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ name, role, department });
    setName('');
    setRole('');
    setDepartment('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Name</label>
        <input type="text" className="form-control" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label htmlFor="role" className="form-label">Role</label>
        <input type="text" className="form-control" id="role" value={role} onChange={(e) => setRole(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label htmlFor="department" className="form-label">Department</label>
        <input type="text" className="form-control" id="department" value={department} onChange={(e) => setDepartment(e.target.value)} required />
      </div>
      <button type="submit" className="btn btn-success">Add Staff</button>
    </form>
  );
};

export default AddStaffForm;
