import './App.css';
import Item from "./components/Item";
import ItemDate from "./components/ItemDate"
function App() {
  const Product = [
    { id : "p1",
      name: "Nirma",
      amount : 200,
      date: Date(2000,9,4),
    },

    { id : "p2",
      name: "excel",
      amount : 300,
      date: Date(1995,2,12),
    },

    { id : "p3",
      name: "Sikka",
      amount : 150,
      date: Date(2004,7,18),
    },

    { id : "p4",
      name: "Ghadhi",
      amount : 250,
      date: Date(1998,6,28),
    },

  ]
  return (
    <div>
      <Card items ={Product}></Card>
    </div>
  );
}

export default App;
