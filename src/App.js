import Heading from "./components/Heading";
import Tours from "./components/Tours"
import data from './data';
function App() {
  console.log("data inside app",data);

  return (
    <div>
      <Heading></Heading>
      <Tours data={data}/>
     

    </div>
  );
}

export default App;