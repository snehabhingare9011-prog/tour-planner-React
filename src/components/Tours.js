import TourList from "./TourList";

const Tours=(props)=>{
    console.log("inside my tour component",props.data);
    const data=props.data;
    return (
        <div>

            {
                data.map((tour)=>{
                    return <TourList key={tour.id} tour={tour}></TourList>
                })
                
            }



        </div>
    )
}

export default Tours;