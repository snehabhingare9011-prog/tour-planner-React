import Heading from "./components/Heading";
import Tours from "./components/Tours"
import data from './data';
function App() {
  console.log("data inside app",data);

  return (
    <div className="min-h-screen bg-gray-100">
      <Heading></Heading>
      <Tours data={data}/>
     

    </div>
  );
}

export default App;