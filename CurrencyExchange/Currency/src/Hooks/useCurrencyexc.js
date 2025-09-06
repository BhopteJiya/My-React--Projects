import { useState,useEffect } from "react";

function useCurrencyexc(currency){

    const [data,Setdata]=useState({});
    useEffect(()=>
    {
        fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
        .then((res)=>(res.json()))
        .then((res)=>setData(res[currency]));
        console.log(" data : " ,data);
    },[currency])
    return data;
}
export default useCurrencyexc;