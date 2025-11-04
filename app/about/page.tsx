"use client";
import React, { useEffect } from 'react'


const page = () => {
  useEffect(()=>{
    console.log("mount");
    return ()=>{
        console.log("unmount");
    }
  }, []);
  return(
    <div>
        <h2>Hello component</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Click me</button>
    </div>
  );
  

}

export default page;
