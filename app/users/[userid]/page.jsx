import React from 'react';
import { GetuserById } from '../../lib/data';

const UserDetailPage = async ({ params }) => {
    const {userid} = await params;
    const user = await GetuserById(userid)
    console.log(ueer)
    return (
        <div>
            
        </div>
    );
};

export default UserDetailPage;