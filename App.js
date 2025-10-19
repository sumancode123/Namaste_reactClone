import React from "react";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img
          src={process.env.PUBLIC_URL + '/logo192.png'}
          alt="Logo"
          className="center-logo"
        />
        <h1>Namaste World</h1>
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <br />
        <a
          href="https://github.com/your-username/your-repo"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
        >
          Clone this site on GitHub
        </a>
      </header>
    </div>
  );
}

export default App;

