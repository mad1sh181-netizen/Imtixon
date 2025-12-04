import logo from './logo.svg';
import './App.css';
import  { Footer, Headr,Just } from './o.jsx';

function App() {
    const [matn, setMatn] = useState("Assalomu alaykum");

  // Funksiya tugma bosilganda matnni almashtiradi
  const matnAlmashtir = () => {
    if (matn === "Assalomu alaykum") {
      setMatn("Xush kelibsiz");
    } else {
      setMatn("Assalomu alaykum");
    }}
  return (
    <div className="App">
       <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{matn}</h1>
      <button onClick={matnAlmashtir}>Matnni almashtirish</button>
    </div>
      <div>
        <h1>Welcome React</h1>
      </div>
     <Just />
     <Headr />
     <Footer />
    </div>
  );
}

export default App;
