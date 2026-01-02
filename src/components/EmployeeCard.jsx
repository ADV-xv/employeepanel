import React from 'react'
import './EmployeeCard.css'

export default function EmployeeCard(props) {
  const {
    id = '',
    name = 'No Name',
    email = 'No email',
    city = '',
    country = '',
    profilePic = '',
    coverPic = '',
    status = 'inactive',
  } = props

  const statusClass = status === 'active' ? 'active' : 'inactive'

  const coverStyle = {
    backgroundImage: coverPic ? 'url(' + coverPic + ')' : 'none',
  }

  return (
    <div className="employee-card">
      <div className="card-cover" style={coverStyle} aria-hidden="true" />

      <div className="card-main">
        <div className="profile-wrap">
          <img
            className="profile-pic"
            src={profilePic}
            alt={name + ' profile'}
          />
        </div>

        <div className="card-info">
          <h3 className="card-name">{name}</h3>
          <p className="card-meta">{city}{city && country ? ', ' : ''}{country}</p>
          <p className="card-email">{email}</p>
        </div>

        <div className="card-footer">
          <span className={'status-badge ' + statusClass}>{status}</span>
          <span className="id-badge">ID: {id}</span>
        </div>
      </div>
    </div>
  )
}
