import React from 'react'

const IdCard = (props) => {
  return (
    <div style={styles.card}>
      <img src={props.picture} alt={`${props.firstName} ${props.lastName}`} style={styles.image} />
      <div style={styles.info}>
        <p><strong>First Name:</strong> {props.firstName}</p>
        <p><strong>Last Name:</strong> {props.lastName}</p>
        <p><strong>Gender:</strong> {props.gender}</p>
        <p><strong>Height:</strong> {props.height} cm</p>
        <p><strong>Birth:</strong> {props.birth.toDateString()}</p>
      </div>
    </div>
  );
};

const styles = {
  card: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '15px',
    margin: '10px',
    maxWidth: '400px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  image: {
    width: '100px',
    height: '100px',
    borderRadius: '8px',
    objectFit: 'cover',
    marginRight: '20px',
  },
  info: {
    fontSize: '14px',
    lineHeight: '1.6',
  },

  
};


export default IdCard;



