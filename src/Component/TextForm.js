import React, {useState} from 'react'

export default function TextForm(props) {
  //UpperCase
    const handleClick = ()=>{
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted  to uppercase!", "success");
    }

    //LowerCase
    const handleloClick = ()=>{
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted  to lowercase!", "success");
    }

    //ClearText
    const handleclearClick = ()=>{
        let newText = '';
        setText(newText);
        props.showAlert("Text is  cleared!", "success");
    }

    //Reverse String
    const handlereverseClick = ()=>{
        let newText =  text.split('').reverse().join('');
        setText(newText);
        props.showAlert("Text is converted to reverse string!", "success");
    }

    //Copy Text
    const handleCopy = ()=>{
      var text = document.getElementById("myBox");
      text.select();
      navigator.clipboard.writeText(text.value);
      document.getSelection().removeAllRanges();
      props.showAlert("copied to Clipboard!", "success");
    }

    //Remove Extra Space
    const handleExtraSpace = ()=>{
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "));
      props.showAlert("Extra Spaces  removed!", "success");
    }
    
    const handleOnChange = (event) =>{
        setText(event.target.value);
    }

    const [text, setText] = useState('');

  return (
    <>
    <div className="container" style={{color: props.mode=== 'dark'?'white':'#042743'}}>
        <h1 className='mb-4'>{props.heading}</h1>
    <div className="mb-3">
  <textarea className="form-control" value= {text} onChange={handleOnChange} style={{backgroundColor: props.mode=== 'dark'?'#36454F':'white', color: props.mode=== 'dark'?'white':'black'}}id="myBox" rows="8"></textarea>
</div>

<button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleClick}>Convert to Uppercase</button>
<button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleloClick}>Convert to lowercase</button>
<button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handlereverseClick}>Reverse string</button>
<button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleclearClick}>Clear text</button>
<button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleCopy}>Copy Text</button>
<button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleExtraSpace}>Remove Extra Spaces</button>

    </div>

    <div className="container my-3" style={{color: props.mode=== 'dark'?'white':'black'}}>
      <h2>Your text summary</h2>
      <p>{text.split(" ").filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} Minutes read</p>
      <h3>preview</h3>
      <p>{text.length>0?text:"Nothing to preview!"}</p>
    </div>
    </>
  )
}
