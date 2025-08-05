import React from 'react';

const StaffList = ({ staff, onEdit, onDelete }) => {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Department</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {staff.map((member) => (
          <tr key={member.id}>
            <td>{member.name}</td>
            <td>{member.role}</td>
            <td>{member.department}</td>
            <td>
              <button className="btn btn-primary btn-sm me-2" onClick={() => onEdit(member)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => onDelete(member.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StaffList;
