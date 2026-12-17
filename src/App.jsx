// import React from "react";

import { useEffect } from "react";

import { useState } from "react";
import "./App.css"

const App = () => {
  const [arr,setArr]=useState([])
  const [loading,setLoading]=useState(true)

  useEffect(()=>{
    fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false`,
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setArr(data)
        setLoading(false)
      }).catch((err)=>{
        console.log(err)
        setLoading(false)
      })
  },[])
  
  if(loading){
    return(
      <div>loading...</div>
    )
  }
  return (
    <div>
      

      <table id="table">
        <thead id="thead">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Current Price</th>
          </tr>
        </thead>

        <tbody id="tbody">
          {arr.map((item, i) => (
            <tr key={i}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.current_price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
