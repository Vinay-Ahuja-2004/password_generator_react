import {useState,useEffect} from 'react';


//length
//number//
//character
//password
function App(){

    const[length,setlength]=useState(8);
    const[number,setnumber]=useState(false);
    const[character,setcharacter]=useState(false);
    const[password,setpassword]=useState("");

    const generate=function(){
      let str="";
      str+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      if(number) str+="0123456789";
      if(character) str+="!@#$%^&*()_+[]{}|;:,.<>?"
      let ans="";
      for (let i = 0; i < length; i++) {
        let ch = Math.floor(Math.random()*str.length)
        ans+=str.charAt(ch);
      }
      setpassword(ans)
     
    }
     useEffect(()=>{
        generate();
      },[length,number,character,setpassword])
    return(
      <>
      <div style={{textAlign : "center"}}>
        <h1>Random Password Generator</h1>
        <input 
        type="text"
        placeholder='password'
        value={password}
         />
         <input type="range"
         min={6}
         max={20}
         value={length} 
         onChange={(e)=>setlength(e.target.value)}
         />
         <label>"length : " {length}</label>
         <input type="checkbox" 
         defaultChecked={number}
         onChange={()=>setnumber((prev)=>!prev)}
         />
         <label>numbers</label>
         <input type="checkbox" 
         defaultChecked={character}
         onChange={()=>setcharacter((prev)=>!prev)}
         />
         <label>characters</label>

      </div>
      </>
    )
  }
  export default App;