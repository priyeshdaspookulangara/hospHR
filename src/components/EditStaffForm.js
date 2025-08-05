import React, { useState, useEffect } from 'react';

const EditStaffForm = ({ staff, onUpdate }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('');

  useEffect(() => {
    if (staff) {
      setName(staff.name);
      setRole(staff.role);
      setDepartment(staff.department);
    }
  }, [staff]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({ ...staff, name, role, department });
  };

  if (!staff) return null;

  return (
    <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Staff</h5>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="edit-name" className="form-label">Name</label>
                <input type="text" className="form-control" id="edit-name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label htmlFor="edit-role" className="form-label">Role</label>
                <input type="text" className="form-control" id="edit-role" value={role} onChange={(e) => setRole(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label htmlFor="edit-department" className="form-label">Department</label>
                <input type="text" className="form-control" id="edit-department" value={department} onChange={(e) => setDepartment(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary">Save Changes</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditStaffForm;
