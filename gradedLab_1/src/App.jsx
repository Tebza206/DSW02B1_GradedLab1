import Header from "./Header";
import Footer from "./Footer";
import ClassList from "./ClassList"
import { useState, useEffect } from "react";

export default function App(){
  const [classes, setClasses] = useState([{name:"Karate",trainer:"John",slots:5},
    {name:"Yoga",trainer:"Mary",slots:5},
    {name:"Meditation",trainer:"Kristi",slots:8}
  ]);

  function booking(name){
    setClasses(
      classes.map((item) => {
        if (item.name === name){
          return{item, slots: item.slots > 0 ? item.slots - 1 : 0}
        } else{
          return item
        }
      })
    )
  }

  useEffect(() => {
    console.log("Bookings updated")
  },[classes])

  return(
    <div>
      <Header/>
      <ClassList classes={classes}/>
      <Footer/>




    </div>
    
  )
}