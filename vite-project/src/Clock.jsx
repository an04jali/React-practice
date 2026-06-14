import React, { useState, useEffect } from 'react'

const Clock = () => {
 const [time, setTime] = useState(new Date().toLocaleTimeString());//state variable
 const [show, hide] = useState(true);

 // setInterval(()=>{
 //  setTime(new Date().toLocaleTimeString());//set interval web api k pass jaega , but multple times ese jaega isliyew hm useEffect use krenge
  //}, 1000)// this WILL update by re rendering by calling and saaying to web api(fetch, console.log)

 useEffect(()=>{
   setTime(new Date().toLocaleTimeString());
   console.log("hi");
 }, 1000);//ab single set interval jaegav or re render bhi hota rhega

  return (
   <>
   //display and hide button
   <button on onClick={()=>setShow(!show)}>{show?"show": "hide"}</button>
   <h1>Current Time: {time}</h1>
   </>
  )
}

export default Clock;
