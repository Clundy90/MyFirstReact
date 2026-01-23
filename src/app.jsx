import { useState } from "react";
import { getGifs } from "./getGifs"; // Fetching data logic
import { download } from "./download"; // Download logic
import "./app.css";

function App() {
  /* 1. STATE (The App's Memory)
     - gifs: Stores the list of images we get from Giphy.
     - query: Stores what you are currently typing.
     - isLoading: A true/false switch to tell us if the API is busy.
  */

  const [gifs, setGifs] = useState([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  /* 2. ASYNC (Handling the "Wait")
     - We use 'async' because talking to an API takes time.
     - 'await' tells the code: "Pause here until the data arrives."
  */
  const handleParty = async (e) => {
    e.preventDefault(); // Prevents the browser from refreshing the page
    if (!query) return; // Exit if the input is empty

    setIsLoading(true); // Turn "Waiting" mode ON
    try {
      // We 'await' the result from our getGifs helper file
      const data = await getGifs(query);

      // We update the state by keeping old gifs (...gifs) and adding new ones (...data)
      setGifs([...gifs, ...data]);
      setQuery(""); // Reset search bar
    } catch (err) {
      console.error("The API failed:", err);
    } finally {
      setIsLoading(false); // Turn "Waiting" mode OFF no matter what
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Giphy Party 2.0</h1>

        <form onSubmit={handleParty} className="search-form">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
          />

          {/* 3. CONDITIONAL BUTTON TEXT
             This replaces the loading spinner. It's a simple "If/Else" 
             using a ternary operator: (Condition ? True : False)
          */}
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Searching..." : "Start Party!"}
          </button>

          <button
            type="button"
            onClick={() => setGifs([])}
            className="clear-btn"
          >
            Clear Floor
          </button>
        </form>
      </header>

      <main className="gif-grid">
        {/* 4. .MAP (Drawing the Grid)
           This loops through our 'gifs' array and draws a card for each one.
        */}
        {gifs.map((gif, index) => (
          <div key={`${gif.id}-${index}`} className="gif-card">
            <img src={gif.images.fixed_height.url} alt={gif.title} />
            <div className="card-controls">
              <button
                className="download-btn"
                onClick={() => download(gif.images.fixed_height.url, gif.title)}
              >
                Download
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;
