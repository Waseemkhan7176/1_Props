import React,{useState} from "react";


export default function Textform2(prop) {
    const [text,setText]=useState("");
    const handleOnchange=(e)=>{
        setText(e.target.value)
    }
    const handleclick=()=>{
        let newText=text.toLowerCase();
        setText(newText)
        prop.showAlert("Converted to LowerCase","success")

        


    }
    const handleclear=()=>{
      let  newText="";
      setText(newText)
      prop.showAlert("Success texed Cleared","success")

     
    }
    const handleCap=()=>{
      let a=text.endsWith("@gmail.com");
      if (true==a) {
        setText("This is type of gmail syntex");
      } 
    }
    const handleCopy=()=>{
     let text=document.getElementById("myBox");
     text.select();
     navigator.clipboard.writeText(text.value);
    }
    const handlePaste=()=>{
      navigator.clipboard.readText();
      document.getElementById('box').innerText=text;
    }
    const handleSpaceRemove=()=>{
      let newText=text.split(/[ ]+/);
      setText(newText.join(" "))
      
    }
  return (
    <>
    <div className="mb-3">
      <h1 style={ {color:prop.mode==='dark'?'white':'black'}} >{prop.heading}</h1>
      <textarea className="form-control" id="myBox" value={text} style={ {background:prop.mode==='dark'?'grey':'white',color:prop.mode==='dark'?'white':'black'}}  rows={8} onChange={handleOnchange}></textarea>
        <button className="btn btn-primary my-2 mx-2" onClick={handleclick}>Convert to lowercase</button>
        <button className="btn btn-primary my-2 mx-2" onClick={handleclear}>Clear</button>
        <button className="btn btn-primary my-2 mx-2" onClick={handleCap}>gmail syntex check</button>
        <button className="btn btn-primary my-2 mx-2" onClick={handleCopy}>Copy Text</button>
        <button className="btn btn-primary my-2 mx-2" onClick={handlePaste}>Paste Text</button>
        <button className="btn btn-primary my-2 mx-2" onClick={handleSpaceRemove}>Remove extra spaces</button>

    </div>
    <div className="container my-3" style={ {color:prop.mode==='dark'?'white':'black'}}>
      <h2 >Your Summery is analised</h2>
      
      <p >
        it has {text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008*text.split(" ").length } Minutes reads</p>
      <h3>Preview</h3>
      <p>{text.length>0?text:"Enter Something You Want"}</p>
      <p  onClick={handlePaste} id="box"></p>

    </div>
    </>
  )
}

