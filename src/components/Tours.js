import { useState } from "react";
import TourList from "./TourList";
import NoTour from "./NoTour";

const Tours=(props)=>{
    const[data,setData]=useState(props.data);
   
    console.log("inside my tour component");

    function filterTour(id){

        setData(data.filter((tour)=>tour.id!==id))


    }
   
 
    return (
            <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-8 p-8">

            {
                data.length===0?(<NoTour setData={setData} data={props.data}/>):(data.map((tour)=>{
                    return <TourList key={tour.id} tour={tour} filterTour={filterTour}></TourList>
                }))
                
                
            }

        </div>
    )
}

export default Tours;

