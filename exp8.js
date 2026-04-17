import "./App.css";

function Car(props){
  return <h2>Hi, I am a {props.brand}!</h2>;
}

function event(){
  alert("Button Clicked!");
}

function Goal(props){
  return (
    <h2>
      {props.goal ? "Goal Scored!" : "No Goal!"}
    </h2>
  );
}

function App() {
  const arr = ["Messi", "Ronaldo", "Neymar", "Mbappe"];
  return (
    <div className="App">
      <Car brand="BMW" />
      <Car brand="Audi" />
      <button onClick={event}>Click Me</button>
      <Goal goal={false} />
      <ul>
        {arr.map((player) => (<li>{player}</li>))}
      </ul>
    </div>
  );
}

export default App;