import Card from "./components/cardss/Card";
import superheroCards from "./data/superheroCards";
import "./App.css"
import Head from "./components/header/Head";
function App(){
  return (
    <div className="parent">
      <Head/>
      <div className="siblings">
        {superheroCards.map(hero =>(
        <Card key={hero.id} hero={hero}/>
      ))}
      </div>
      
    </div>
  );
}

export default App
