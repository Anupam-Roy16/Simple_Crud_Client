// import React from 'react';

import Usertable from "../components/usertable";
import { Getuser } from "../lib/data";
const Userpage = async () => {
const users = await Getuser();
    return (
        <div>
            user management: {users.length}
            <Usertable users={users}></Usertable>
        </div>
    );
};

export default Userpage;