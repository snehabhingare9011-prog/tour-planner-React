import { useState } from "react";

function TourList(props){
    const [readMore,setReadMore]=useState(false);
    
    console.log("inside my tourList",props);
    const tour=props.tour;

    function clickHandler(){
        props.filterTour(tour.id);
    }
    return (
        <div>
            <img src={tour.image} alt={tour.name}></img>
            <h2>{tour.name}</h2>
            <h3>₹{tour.price}</h3>
            <p>
                {
                    readMore? tour.info:`${tour.info.substring(0,200)}...`
                    
                  
                }
                <button onClick={()=>setReadMore(!readMore)}>
                    {
                        readMore?"Show less":"readMore"
                    }
                </button>
            </p>
            <button onClick={clickHandler}>Not Interested</button>
        </div>
    )
 }

 export default TourList