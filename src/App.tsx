import { APP_NAME, TAGLINE } from './constants';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
      <div className="card bg-white dark:bg-gray-800 p-12 shadow-xl animate-fade-in flex flex-col items-center text-center max-w-lg">
        <div className="w-24 h-24 bg-agro-900 rounded-3xl mb-8 flex items-center justify-center">
          <img src="/icon.svg" alt="Logo" className="w-16 h-16" />
        </div>
        <h1 className="text-4xl mb-4 text-agro-900 dark:text-agro-400">{APP_NAME}</h1>
        <p className="text-muted-foreground tracking-wide font-medium">{TAGLINE}</p>
        <button className="mt-8 bg-agro-700 hover:bg-agro-900 text-white px-8 py-3 font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
