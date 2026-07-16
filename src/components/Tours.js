import { useState } from "react";
import TourList from "./TourList";
import NoTour from "./NoTour";

const Tours=(props)=>{
    const[data,setData]=useState(props.data);
   
    console.log("inside my tour component",props.data);

    function filterTour(id){

        setData(data.filter((tour)=>tour.id!==id))


    }
    
    return (
        <div>

            {
                data.length===0?(<NoTour setData={setData} data={props.data}/>):(data.map((tour)=>{
                    return <TourList key={tour.id} tour={tour} filterTour={filterTour}></TourList>
                }))
                
                
            }



        </div>
    )
}

export default Tours;