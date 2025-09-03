import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Wallets from "./pages/Wallets";
import NewSeed from "./pages/NewSeed";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/wallets" element={<Wallets />} />
          <Route path="/newseed" element={<NewSeed />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
