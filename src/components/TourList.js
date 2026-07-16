import { useState } from "react";

function TourList(props){

    const [readMore,setReadMore]=useState(false);
    console.log("inside my tourList");

    const tour=props.tour;

    function clickHandler(){
        props.filterTour(tour.id);
    }

    return (
        <div  className="w-[380px] rounded-xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <img src={tour.image} alt={tour.name}  className="h-64 w-full rounded-t-xl object-cover"></img>
            <div className="p-5">
            <h3 className="text-2xl font-bold text-green-600">₹{tour.price}</h3>
            <h2 className="mt-2 text-xl font-bold text-gray-800">{tour.name}</h2>
            <p className="mt-4 text-gray-600 leading-7">
                {
                    readMore? tour.info:`${tour.info.substring(0,200)}...`
                    
                  
                }
                <button  className="ml-2 cursor-pointer font-semibold text-blue-600" onClick={()=>setReadMore(!readMore)}>
                    {
                        readMore?"Show less":"readMore"
                    }
                </button>
            </p>
            <button  className="mt-6 w-full rounded-lg border border-red-500 py-3 font-semibold text-red-500 transition duration-300 hover:bg-red-500 hover:text-white" onClick={clickHandler}>Not Interested</button>
            </div>
        </div>
    )
 }

 export default TourList;