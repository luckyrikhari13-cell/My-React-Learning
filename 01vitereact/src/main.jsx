
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
    return (
        <div>
            <h1>Custom App</h1>
        </div>
        // we can use same function in this file to render it to the page
    )
}


// const ReactElement = {
//   type: "a",
//   props: {
//     href: "https://google.com",
//     target: "_blank",
//   },
//   children: "click  me to visit google",
//   // this will not work in inside the react render because they have there way of rendering , i can change type from type to lucky how will react know then so we cant pass it we have to use specail method provided by react library thay is React.createElement
// };


const anotherElement = (
    <a href="https://google.com" target="_blank">
    Visit google </a>
)
//the special format that need to be passed in react.createElement is below
const reactElement = React.createElement(
    'a' , {href : 'https://google.com' , target: "_blank"} , 'click me to visit google',anotherUser
)

const anotherUser = "lucky is a boy"
createRoot(document.getElementById('root')).render(
   reactElement
)
