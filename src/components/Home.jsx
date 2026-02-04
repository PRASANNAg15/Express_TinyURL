import 'bootstrap/dist/css/bootstrap.min.css';
import "/src/CSS/Home.css";
import { useState } from 'react';
function Home(){
    const[url,Seturl]=useState("");
    const[show,SetShow]=useState(false);
    const[shortUrl,SetShortUrl]=useState("");
    async function handleSubmit(){
        const res=await fetch("/api/submit",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({url})
        });
        const data=await res.json();
        if(data.shortUrl){
            SetShortUrl(data.shortUrl);
            console.log(data.shortUrl);
            SetShow(true);
        }
        else{
            alert("INVALID URL")
        }
    }
    return(
        <>
        <div id="body">
        <div id="top"><img src="./src/assets/logo.png" alt="logo" /><h4>Welcome To <span style={{color:"red"}}>trimURL</span></h4><button className='btn btn-danger'>Log Out</button></div>
        <form id='content'>
            <label>Enter the URL to Short it:</label>
            <br />
            <input type="text" placeholder="URL" onChange={(e)=>Seturl(e.target.value)}/>
            <br />
            <label>URL:</label>
            <br />
            {show &&(
            <input type="text"  value={shortUrl}/>)}
            <br />
            <br />
            <button type='button' className='btn btn-secondary' onClick={handleSubmit}>Submit</button>
        </form>
        </div>
        </>
    )
}
export default Home;