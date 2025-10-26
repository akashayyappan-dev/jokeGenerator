import type React from "react";
import './Button.css'
interface ApiInter{
    callApi:() => Promise<void>;
}

const Button : React.FC<ApiInter> = ({callApi}) => {
  return (
    <div className="btnHolder">
         <button onClick={()=>callApi()}>Get Joke</button>
    </div>
  )
}

export default Button