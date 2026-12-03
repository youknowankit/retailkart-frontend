import { useState } from "react";
import api from "./services/api";

function App() {
  const [result, setResult] = useState("Not tested");

  const testConnection = async () => {
    try {
      const response = await api.get("http://localhost:8000/health");
      console.log(response);
      setResult(`Connected: ${response.data.data.api}`);
    } catch (error) {
      console.error(error);
      setResult("Connection failed. Check the console.");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-5 bg-slate-950 text-white">
      <h1 className="text-4xl font-bold">RetailKart</h1>

      <button
        onClick={testConnection}
        className="rounded-lg bg-indigo-600 px-6 py-3 hover:bg-indigo-500"
      >
        Test Backend Connection
      </button>

      <p>{result}</p>
    </main>
  );
}

export default App;
