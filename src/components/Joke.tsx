import { useEffect, useState } from 'react'
import Button from './Button'
import './Joke.css'
const Joke = () => {
    const[data,setData]=useState<any>({});
    const[loading,setLoading]=useState<boolean>(true);
    const fetchJoke=async ()=>{
        setLoading(true)
        const res=await fetch('https://sv443.net/jokeapi/v2/joke/Any');
        const json=await res.json();
        setData(json);
        console.log(data)
        setLoading(false)
    }
    useEffect(()=>{
        fetchJoke();
    },[])
  return (
    <div>
        <Button callApi={fetchJoke}/>
        {loading ? <p>Loading</p>:
        <p className="jokeHolder">
           {data.setup} <br />
           {data.delivery}
        </p> }
    </div>
  )
}

export default Joke