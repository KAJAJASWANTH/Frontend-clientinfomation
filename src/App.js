// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ClientTable from "./ClientTable";
import "./ClientTable.css";
import "./StockPage.css";

// Stock pages
import AAPL from "./stocks/AAPL";
import TSLA from "./stocks/TSLA";
import AMZN from "./stocks/AMZN";
import MSFT from "./stocks/MSFT";
import GOOG from "./stocks/GOOG";
import NFLX from "./stocks/NFLX";

// Chatbot
import Chat from "./Chat";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ClientTable />} />
        <Route path="/stock/AAPL" element={<AAPL />} />
        <Route path="/stock/TSLA" element={<TSLA />} />
        <Route path="/stock/AMZN" element={<AMZN />} />
        <Route path="/stock/MSFT" element={<MSFT />} />
        <Route path="/stock/GOOG" element={<GOOG />} />
        <Route path="/stock/NFLX" element={<NFLX />} />
      </Routes>

      {/* ✅ Always load chatbot, for debugging */}
      <Chat />
    </Router>
  );
}

export default App;
