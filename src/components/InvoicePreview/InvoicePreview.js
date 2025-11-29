import React, { useRef } from "react";
import html2pdf from "html2pdf.js";
import "../InvoicePreview/InvoicePreview.css";
import { useNavigate } from "react-router-dom";

const InvoicePreview = ({ invoiceData, onReset }) => {
  const invoiceRef = useRef();
  const navigate = useNavigate();

  // Format currency with commas
  const formatCurrency = (amount) => {
    return `₦${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const downloadPDF = () => {
    const element = invoiceRef.current;
    const opt = {
      margin: 10,
      filename: `invoice-${invoiceData.invoiceNumber}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };

  const printInvoice = () => {
    window.print();
  };

  const handleReset = () => {
    onReset(); // Clear the invoice data
    navigate("/"); // Navigate back to home page
  };

  return (
    <div className="invoice-preview">
      <div className="preview-actions">
        <button onClick={downloadPDF} className="action-btn download">
          Download Invoice (PDF)
        </button>
        <button onClick={printInvoice} className="action-btn print">
          Print
        </button>
        <button onClick={handleReset} className="action-btn reset">
          Create New Invoice
        </button>
      </div>

      <div ref={invoiceRef} className="invoice-document">
        <header className="invoice-header">
          <div className="invoice-title">
            <h1>INVOICE</h1>
            <p className="invoice-number">#{invoiceData.invoiceNumber}</p>
          </div>
          <div className="invoice-meta">
            <p>
              <strong>Date:</strong>{" "}
              {new Date(invoiceData.invoiceDate).toLocaleDateString()}
            </p>
            <p>
              <strong>Due Date:</strong>{" "}
              {new Date(invoiceData.dueDate).toLocaleDateString()}
            </p>
          </div>
        </header>

        <div className="invoice-parties">
          <div className="from">
            <h3>From:</h3>
            <p>
              <strong>{invoiceData.freelancerName}</strong>
            </p>
            <p>{invoiceData.freelancerEmail}</p>
            <p>{invoiceData.freelancerPhone}</p>
            <p style={{ whiteSpace: "pre-line" }}>
              {invoiceData.freelancerAddress}
            </p>
          </div>
          <div className="to">
            <h3>To:</h3>
            <p>
              <strong>{invoiceData.clientName}</strong>
            </p>
            <p>{invoiceData.clientEmail}</p>
            <p>{invoiceData.clientPhone}</p>
            <p style={{ whiteSpace: "pre-line" }}>
              {invoiceData.clientAddress}
            </p>
          </div>
        </div>

        <table className="services-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Quantity</th>
              <th>Rate</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.services.map((service, index) => (
              <tr key={index}>
                <td>{service.description}</td>
                <td>{service.quantity}</td>
                <td>{formatCurrency(service.rate)}</td>
                <td>{formatCurrency(service.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>{formatCurrency(invoiceData.subtotal)}</span>
          </div>
          {invoiceData.taxRate > 0 && (
            <div className="summary-row">
              <span>Tax ({invoiceData.taxRate}%):</span>
              <span>{formatCurrency(invoiceData.tax)}</span>
            </div>
          )}
          <div className="summary-row total">
            <span>Total:</span>
            <span>{formatCurrency(invoiceData.total)}</span>
          </div>
        </div>

        {invoiceData.notes && (
          <div className="invoice-notes">
            <h3>Notes</h3>
            <p>{invoiceData.notes}</p>
          </div>
        )}

        <div className="invoice-terms">
          <p>
            <strong>Payment Terms:</strong> {invoiceData.paymentTerms}
          </p>
          <p>Thank you for your business!</p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;