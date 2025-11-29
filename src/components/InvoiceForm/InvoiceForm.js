import React, { useState } from "react";
import "../InvoiceForm/InvoiceForm.css";

const InvoiceForm = ({ onGenerate }) => {
  const [formData, setFormData] = useState({
    // Freelancer Information
    freelancerName: "",
    freelancerEmail: "",
    freelancerPhone: "",
    freelancerAddress: "",

    // Client Information
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",

    // Invoice Details
    // invoiceNumber: `INV-${Date.now()}`,
    invoiceNumber: `INV-${Date.now().toString(36).toUpperCase()}`,

    invoiceDate: new Date().toISOString().split("T")[0],
    dueDate: "",

    // Services
    services: [
      {
        description: "",
        quantity: 1,
        rate: 0,
        amount: 0,
      },
    ],

    // Payment Information
    taxRate: 0,
    notes: "",
    paymentTerms: "Due upon receipt",
  });

  // Format currency with commas
  const formatCurrency = (amount) => {
    return `₦${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Parse formatted currency back to number
  const parseCurrency = (formattedValue) => {
    return parseFloat(formattedValue.replace(/[₦,]/g, "")) || 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleServiceChange = (index, field, value) => {
    const updatedServices = [...formData.services];

    if (field === "rate") {
      // If it's a rate field, parse the formatted value
      updatedServices[index][field] = parseCurrency(value);
    } else {
      updatedServices[index][field] = value;
    }

    // Calculate amount
    if (field === "quantity" || field === "rate") {
      updatedServices[index].amount =
        updatedServices[index].quantity * updatedServices[index].rate;
    }

    setFormData((prev) => ({
      ...prev,
      services: updatedServices,
    }));
  };

  const addService = () => {
    setFormData((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          description: "",
          quantity: 1,
          rate: 0,
          amount: 0,
        },
      ],
    }));
  };

  const removeService = (index) => {
    if (formData.services.length > 1) {
      const updatedServices = formData.services.filter((_, i) => i !== index);
      setFormData((prev) => ({
        ...prev,
        services: updatedServices,
      }));
    }
  };

  const calculateSubtotal = () => {
    return formData.services.reduce((sum, service) => sum + service.amount, 0);
  };

  const calculateTax = () => {
    const subtotal = calculateSubtotal();
    return (subtotal * formData.taxRate) / 100;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const invoiceData = {
      ...formData,
      subtotal: calculateSubtotal(),
      tax: calculateTax(),
      total: calculateTotal(),
    };

    // Store the invoice data in sessionStorage to access in the new tab
    sessionStorage.setItem("currentInvoice", JSON.stringify(invoiceData));

    // Open the preview route in a new tab
    const previewUrl = `${window.location.origin}/preview`;
    window.open(previewUrl, "_blank");

    // Optional: Still call onGenerate if needed for parent component
    onGenerate(invoiceData);
  };

  return (
    <form className="invoice-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h2>Freelancer Information</h2>
        <div className="form-grid">
          <input
            type="text"
            name="freelancerName"
            placeholder="Your Name/Company"
            value={formData.freelancerName}
            onChange={handleInputChange}
            required
          />
          <input
            type="email"
            name="freelancerEmail"
            placeholder="Email"
            value={formData.freelancerEmail}
            onChange={handleInputChange}
            required
          />
          <input
            type="tel"
            name="freelancerPhone"
            placeholder="Phone"
            value={formData.freelancerPhone}
            onChange={handleInputChange}
          />
          <textarea
            name="freelancerAddress"
            placeholder="Address"
            value={formData.freelancerAddress}
            onChange={handleInputChange}
            rows="3"
          />
        </div>
      </div>

      <div className="form-section">
        <h2>Client Information</h2>
        <div className="form-grid">
          <input
            type="text"
            name="clientName"
            placeholder="Client Name/Company"
            value={formData.clientName}
            onChange={handleInputChange}
            required
          />
          <input
            type="email"
            name="clientEmail"
            placeholder="Client Email"
            value={formData.clientEmail}
            onChange={handleInputChange}
            required
          />
          <input
            type="tel"
            name="clientPhone"
            placeholder="Client Phone"
            value={formData.clientPhone}
            onChange={handleInputChange}
          />
          <textarea
            name="clientAddress"
            placeholder="Client Address"
            value={formData.clientAddress}
            onChange={handleInputChange}
            rows="3"
          />
        </div>
      </div>

      <div className="form-section">
        <h2>Invoice Details</h2>
        <div className="form-grid">
          <input
            type="text"
            name="invoiceNumber"
            placeholder="Invoice Number"
            value={formData.invoiceNumber}
            onChange={handleInputChange}
            required
          />
          <input
            type="date"
            name="invoiceDate"
            value={formData.invoiceDate}
            onChange={handleInputChange}
            required
          />
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleInputChange}
            required
          />
          <input
            type="number"
            name="taxRate"
            placeholder="Tax Rate (%)"
            value={formData.taxRate}
            onChange={handleInputChange}
            step="0.01"
          />
        </div>
      </div>

      <div className="form-section">
        <h2>Services</h2>
        {formData.services.map((service, index) => (
          <div key={index} className="service-item">
            <input
              type="text"
              placeholder="Service Description"
              value={service.description}
              onChange={(e) =>
                handleServiceChange(index, "description", e.target.value)
              }
              required
            />
            <input
              type="number"
              placeholder="Quantity"
              value={service.quantity}
              onChange={(e) =>
                handleServiceChange(
                  index,
                  "quantity",
                  parseFloat(e.target.value)
                )
              }
              min="1"
              step="1"
            />
            <input
              type="text"
              placeholder="Rate"
              value={formatCurrency(service.rate)}
              onChange={(e) =>
                handleServiceChange(index, "rate", e.target.value)
              }
              onFocus={(e) => {
                // Show raw number when focused for editing
                if (service.rate > 0) {
                  e.target.value = service.rate.toString();
                }
              }}
              onBlur={(e) => {
                // Format back when leaving the field
                if (service.rate > 0) {
                  e.target.value = formatCurrency(service.rate);
                }
              }}
            />
            <span className="amount">{formatCurrency(service.amount)}</span>
            {formData.services.length > 1 && (
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeService(index)}>
                Remove
              </button>
            )}
          </div>
        ))}
        <button type="button" className="add-service-btn" onClick={addService}>
          + Add Service
        </button>
      </div>

      <div className="form-section">
        <h2>Additional Information</h2>
        <textarea
          name="notes"
          placeholder="Notes or additional information"
          value={formData.notes}
          onChange={handleInputChange}
          rows="4"
        />
        <input
          type="text"
          name="paymentTerms"
          placeholder="Payment Terms"
          value={formData.paymentTerms}
          onChange={handleInputChange}
        />
      </div>

      <div className="form-totals">
        <div className="total-row">
          <span>Subtotal:</span>
          <span>{formatCurrency(calculateSubtotal())}</span>
        </div>
        <div className="total-row">
          <span>Tax ({formData.taxRate}%):</span>
          <span>{formatCurrency(calculateTax())}</span>
        </div>
        <div className="total-row grand-total">
          <span>Total:</span>
          <span>{formatCurrency(calculateTotal())}</span>
        </div>
      </div>

      <button type="submit" className="generate-btn">
        Generate Invoice
      </button>
    </form>
  );
};

export default InvoiceForm;
