import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";

function Github(){

    const data = useLoaderData()

    // const [data,setData] = useState({})
    
    // useEffect(()=>{
    //     fetch(`https://api.github.com/users/jammer98`)
    //     .then(Response => Response.json())
    //     .then(res =>{console.log(res)
    //         setData(res);
    //     })
    // },[])
    
    return(
        <div className="text-center bg-sky-300 text-white text-3xl p-4 m-auto h-lvh flex flex-wrap justify-evenly items-center gap-3 " >
            <p className="text-center bg-white text-black p-2">Github Followers : {data.followers}</p>
            <p className="text-center bg-white text-black p-2">Github UserName : {data.login}</p>
            <img src={data.avatar_url} alt="github profile picture "></img>
        </div>
    )
}

export default Github;

 export const LoaderData = async () =>{
    const res = await fetch(`https://api.github.com/users/jammer98`)
    return res.json()
}