import './App.css';
import RecipeList from './components/RecipeList';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🍴 Recipe Ideas for Taylor</h1>
      </header>
      <RecipeList />
    </div>
  );
}

export default App;
