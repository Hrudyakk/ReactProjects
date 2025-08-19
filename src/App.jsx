import { createElement } from "react"
import { useState } from "react"


  // To create a button in javascript
  // const buttonCreated = createElement("button", {className: "btn btn-primary"}, "Click Me") 


//   const App = () =>{
// let createdRandNum = () =>{

// let randomNumber = Math.floor(Math.random() * 100);

// document.getElementById("result").innerHTML = randomNumber;
// }

// return(
// <div>
// <h1><u>Task 1 - Random Number Generator</u></h1>
// <button onClick={createdRandNum} className="btn btn-primary">Create Random Number</button>
// <div id="result"></div>

// </div>
//   )
// }

//   export default App


//using useState hook



// const App =() =>{

//   const[randNum, setRandNum] = useState(0);

//     let randomNumberCreate =() =>{
//      let ranNo= Math.floor(Math.random()*100);
//      setRandNum(ranNo);
//   }
  
//     return(
//     <div>
//     <h1><u>Task 1 - Random Number Generator using useState hook</u></h1>
//     <button className="btn btn-primary" onClick={randomNumberCreate}>Create Random Number</button>
//     <div>{randNum}</div>
//     </div>
//   )

// }

// export default App


//2. Random Character String Generator using useState hook

// const App = () =>{

//   const [text, setText] = useState("");

//   const generateString =() =>{
//     const result = Math.random().toString(36).substring(2,10);
//     setText(result);
//   }

//   return(
//     <div>
// <h1>Random Character String Generator using useState hook</h1>

// <button onClick={generateString}>Generate Random String</button>

// <div id="randomText">{text}</div>


//     </div>
//   )
// }

// export default App

//using for loop
//  const App = () =>{

//   let [stringText, setStringText] = useState("please click button for random string");


 
//   let generatedRandomText = (len) =>{
//  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
//     let result=' ';
//      let stringLength = chars.length
//      for(let i=0;i<len;i++){
//     result += chars.charAt(Math.floor(Math.random()*stringLength));

    
//     setStringText(result);

//      }


//   }




//   return(
//     <div>
//       <h1>Random String Generator</h1>
//       <button onClick={()=>{generatedRandomText(5)}}>Generate Random Text</button>
//       <p>Random string: {stringText}</p>
//     </div>
//   )
//  }

//  export default App



//3. Character Removal


// const App = () =>{

//   let [char, setChar] = useState("HelloWorld")


//   let removeChar = () =>{
         
// let restString= char.replace("e", ""); //using replace method
// setChar(restString);

//   }

//   return(

//     <div>
//       <h1>Task 3. Character Removal</h1>
//       <button onClick={()=>{removeChar()}}>Remove a character</button>
//       <p>{char}</p>
//     </div>
//   )
// }

// export default App;



//using slice

// const App = () =>{

//   let [text1, setText1] = useState("How are you");

//   let removeText = () =>{
//     let index=1;
//     let resText = text1.slice(0, index) + text1.slice(index+1);
//     setText1(resText);
//   }
  
//   return(
//     <div>
// <h1>Remove a character using slice method</h1>
// <button onClick ={removeText}>Remove a text</button>
// <h3>{text1}</h3>
//     </div>
//   )
// }

// export default App


//4. Password Generator

const App = () =>{
  return(
    <div>
      <h1>Task 4. Password Generator</h1>
    </div>
  )
}