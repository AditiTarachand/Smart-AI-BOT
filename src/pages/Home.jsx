import React, { useContext } from 'react';
import "../App.css"
import { FaArrowUpLong } from 'react-icons/fa6';
import { IoChatboxOutline } from 'react-icons/io5';
import { RiImageAddLine, RiImageAiLine } from 'react-icons/ri';
import { TiPlus } from 'react-icons/ti';
import { dataContext, prevUser, user } from '../context/UserContex';
import Chat from './Chat';
import {query} from '../huggingFace'
import { generateResponse } from '../gemini';

const Home = () => {
  let {startRes, setStartRes,popUp, setPopUp, input, setInput,feature, setFeature,showResult, setShowResult,prevFeature, setPrevFeature, genImgUrl, setGenImgUrl}=useContext(dataContext);
 
 async function handleSubmit(e){
    
     setStartRes(true);
     setPrevFeature(feature)
    
     setShowResult("");
     prevUser.data=user.data;
     prevUser.mime_type=user.mime_type;
     prevUser.imgUrl=user.imgUrl;
     prevUser.prompt=input
     user.data=null
      user.mime_type=null
     user.imgUrl=null
     setInput("")
    let result= await generateResponse()
   setShowResult(result);
    setFeature("chat")

    

  }
  
  function handleImage(e){
    setFeature("upImg")
    
    let file=e.target.files[0]
    let reader= new FileReader()
    reader.onload=(event)=>{
      let base64=event.target.result.split(",")[1]
      user.data=base64
      user.mime_type=file.type
     user.imgUrl = `data:${file.type};base64,${user.data}`
      
    }
   
    reader.readAsDataURL(file)



  }

  async function handleGenerateImg(){
    if(!input) return;
      setStartRes(true);
     setPrevFeature(feature)
        setGenImgUrl("")
     prevUser.prompt=input
     
  //  let result= await query().then((e)=>{
  //  let url=URL.createObjectURL(e);
  //  setGenImgUrl(url);
   
  //  })
  try {
    const blob = await query(); // This now uses the fixed huggingFace.js
    const url = URL.createObjectURL(blob);
    setGenImgUrl(url);
  } catch (error) {
    console.error("Image Generation Failed:", error);
    // Maybe set a placeholder image here if it fails
  }
   setInput("");
    setFeature("chat");
  }




  return (
    <div className='home'>
     <nav>
        <div className="logo" onClick={
          ()=>{
            setFeature("chat")
            startRes(false)
            
            
          }
        }>
            Smart AI BOT
        </div>
      </nav>

       
        {!startRes? <div className="hero">
        <span id="tag">What can I help with?</span>
        <div className="cate">
            <div className="upImg" onClick={()=>{
              document.getElementById("inputImg").click()
            }}>
             <RiImageAddLine/>
             <span>Upload Image</span>
          
            </div>
            <div className="genImg" onClick={()=>{
              setFeature("genImg")
            }}>
             <RiImageAiLine/>
             <span>Generate Image</span>

            </div>
            <div className="chat" onClick={()=>{
              setFeature("chat")
            }} >
              <IoChatboxOutline/>
              <span>Lets Chat</span>
             </div>
        </div>
      </div>:<Chat/>}

      
         
      
        
      <form  className='input-box' onSubmit={(e)=>{
        e.preventDefault();
        if (input) {
          if(feature=="genImg"){
            handleGenerateImg();
          }
          else{
            handleSubmit(e)}}   
          }
                 
        }>
          <img src={user.imgUrl} id="im"/>

          
          <input type="file" accept='image/*' hidden id='inputImg' onChange={handleImage}/>
      

       
       
         {popUp? <div className="pop-up">
          <div className="select-up" onClick={()=>{
            setPopUp(false)
            setFeature("chat")
              document.getElementById("inputImg").click()
            }} >
           <RiImageAddLine/>
             <span>Upload Image</span>
          </div>

          <div className="select-gen" onClick={()=>{
              {
                 setFeature("genImg")}
                setPopUp(false)
               
            }} >
            <RiImageAiLine/>
             <span>Generate Image</span>
          </div>
        </div>:
        null}
       
       
        <div id='add' onClick={()=>{
          setPopUp(prev=>!prev)
        }}>
          {feature=="genImg"?<RiImageAiLine id='genImg'/>:<TiPlus />}
                
          
           
           
            
        </div>


        <input type='text' placeholder='Ask Something...' onChange={(e)=>
         setInput(e.target.value)
        } value={input}>
        </input>
   
         {input?<button id='submit'>
          <FaArrowUpLong />
        </button>:null}
       
 

      </form>
    </div>
  );
}

export default Home;
