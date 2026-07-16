
function NoTour(props){
    console.log("props inside notour",props);
    function clickHandler(){
      
        props.setData(props.data);
    }
    return (
        <div className="mt-24 flex flex-col items-center">
            <h1 className="mb-6 text-4xl font-bold text-gray-700">No Tour Left</h1>
            <button  className="rounded-lg bg-green-600 px-8 py-3 text-lg font-semibold text-white transition duration-300 hover:bg-green-700" onClick={clickHandler}>Refresh</button>
        </div>
    )
}

export default NoTour;