
function NoTour(props){
    console.log("props inside notour",props);
    function clickHandler(){
      
        props.setData(props.data);
    }
    return (
        <div>
            <h1>No Tour Left</h1>
            <button onClick={clickHandler}>Refresh</button>
        </div>
    )
}

export default NoTour;