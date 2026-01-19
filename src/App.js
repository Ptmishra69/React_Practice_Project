import './App.css';
import ProfileCard from "./components/ProfileCard"
import logo from "./logo.png"
function App() {

  return (
    
    <div>
        <ProfileCard name ="Parth"  image = {logo} discription ="I am Parth the best person of the world."/>
        <ProfileCard name="Ramesh" image = "ramesh.png" discription = "Ramesh is the most sophesticated prson"/>
        <ProfileCard name="Suresh" image ="Suresh.png" discription ="Suresh is the most smartest Person"/>
      
    </div>
  );
}

export default App;
