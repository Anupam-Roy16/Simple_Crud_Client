// import React from 'react';

export const Getuser = async () => {
    const response = await fetch('http://localhost:5000/users');
    const data = await response.json();
    return data;
};
export const GetuserById = async (userid) => {
}

// export default Getuser;

    