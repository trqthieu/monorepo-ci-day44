const { getAppVersion } = require('@monorepo/shared');

function App() {
  return {
    render: () => {
      return `
        <div className="app">
          <h1>Monorepo Frontend</h1>
          <p>Version: ${getAppVersion()}</p>
          <p>This is a simplified React component for testing</p>
        </div>
      `;
    }
  };
}

module.exports = App;
