import React from "react";
import { useParams } from "react-router";

function User(){

    const {UserId} = useParams();

    return(
        <div className="bg-gradient-to-r from-sky-300 to-white  h-20 w-full text-center text-3xl"> User : {UserId}</div>
    )
}

export default User;