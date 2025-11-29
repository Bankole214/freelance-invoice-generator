// import InvoicePreview from "./components/InvoicePreview/InvoicePreview";
// import InvoiceForm from "./components/InvoiceForm/InvoiceForm";


// import React, { useState } from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import "./App.css";

// function App() {
//   const [invoiceData, setInvoiceData] = useState(null);

//   const handleGenerateInvoice = (data) => {
//     setInvoiceData(data);
//   };

//   const handleReset = () => {
//     setInvoiceData(null);
//   };

//   return (
//     <Router>
//       <div className="App">
//         <header className="app-header">
//           <h1>Freelance Invoice Generator</h1>
//           <p>Create professional invoices in minutes</p>
//         </header>

//         <main className="app-main">
//           <Routes>
//             <Route
//               path="/"
//               element={<InvoiceForm onGenerate={handleGenerateInvoice} />}
//             />
//             <Route
//               path="/preview"
//               element={
//                 invoiceData ? (
//                   <InvoicePreview
//                     invoiceData={invoiceData}
//                     onReset={handleReset}
//                   />
//                 ) : (
//                   <Navigate to="/" replace />
//                 )
//               }
//             />
//           </Routes>
//         </main>

//         <footer className="app-footer">
//           <div className="footer-content">
//             <p style={{ alignSelf: "center" }}>
//               <span className="footer-name">Adegunle Nurudeen</span> &copy;{" "}
//               {new Date().getFullYear()} Freelance Invoice Generator. All rights
//               reserved.
//             </p>
//           </div>
//         </footer>
//       </div>
//     </Router>
//   );
// }

// export default App;


import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import InvoiceForm from "./components/InvoiceForm/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview/InvoicePreview";
import "./App.css";

function App() {
  const [invoiceData, setInvoiceData] = useState(null);

  // Check for invoice data in sessionStorage when component mounts
  useEffect(() => {
    const storedInvoice = sessionStorage.getItem("currentInvoice");
    if (storedInvoice) {
      setInvoiceData(JSON.parse(storedInvoice));
      // Clear the stored data after using it
      sessionStorage.removeItem("currentInvoice");
    }
  }, []);

  const handleGenerateInvoice = (data) => {
    setInvoiceData(data);
  };

  const handleReset = () => {
    setInvoiceData(null);
  };

  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>Freelance Invoice Generator</h1>
          <p>Create professional invoices in minutes</p>
        </header>

        <main className="app-main">
          <Routes>
            <Route
              path="/"
              element={<InvoiceForm onGenerate={handleGenerateInvoice} />}
            />
            <Route
              path="/preview"
              element={
                invoiceData ? (
                  <InvoicePreview
                    invoiceData={invoiceData}
                    onReset={handleReset}
                  />
                ) : (
                  <div className="no-data-message">
                    <h2>No Invoice Data Found</h2>
                    <p>Please generate an invoice from the main page first.</p>
                    <button onClick={() => (window.location.href = "/")}>
                      Go Back to Form
                    </button>
                  </div>
                )
              }
            />
          </Routes>
        </main>

        <footer className="app-footer">
          <div className="footer-content">
            <p
              style={{
                alignSelf: "center",
                textAlign: "center",
                margin: 0,
                opacity: 0.9,
              }}>
              <span
                style={{
                  fontWeight: "bold",
                  color: "#3498db",
                  marginRight: "0.5rem",
                }}>
                Adegunle Nurudeen
              </span>
              &copy; {new Date().getFullYear()} Freelance Invoice Generator. All
              rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;