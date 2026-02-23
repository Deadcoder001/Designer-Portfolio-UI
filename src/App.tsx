import './App.css'
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    // 'flex flex-col min-h-screen' ensures the footer is always pushed to the bottom
    // 'overflow-hidden' prevents horizontal scrollbars from any massive elements
    <div className="flex flex-col min-h-screen overflow-hidden">
      
      {/* Optional: If Navbar is floating/fixed, you can leave it here. 
          If it's static, it sits at the top naturally. */}
      <Navbar />
      
      {/* 'flex-grow' forces the Home page to take up all available middle space */}
      <main className="flex-grow">
        <Home />
      </main>

      {/* Pass a prop to tell the Footer to slice the shapes in half! */}
      <Footer cutShapesInHalf={true} />
      
    </div>
  );
}

export default App;