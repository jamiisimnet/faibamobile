// src/pages/NewCustomer.js
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCustomer } from '../utils/localStorage';
import './NewCustomer.css';

const NewCustomer = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    frontImage: null,
    backImage: null,
    frontPreview: null,
    backPreview: null,
    package: '',
    mpesaNumber: '',
    serialNumber: '',
    paymentNumber: ''
  });
  const [message, setMessage] = useState('');
  const [scanning, setScanning] = useState(false);
  
  const frontInputRef = useRef(null);
  const backInputRef = useRef(null);

  const packages = [
    { id: 'basic', name: 'Basic', price: 'KSh 500', data: '5GB', validity: '30 days' },
    { id: 'standard', name: 'Standard', price: 'KSh 1000', data: '15GB', validity: '30 days' },
    { id: 'premium', name: 'Premium', price: 'KSh 2000', data: '30GB', validity: '30 days' },
    { id: 'unlimited', name: 'Unlimited', price: 'KSh 5000', data: 'Unlimited', validity: '30 days' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          [`${type}Image`]: file,
          [`${type}Preview`]: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFrontUpload = () => {
    frontInputRef.current.click();
  };

  const triggerBackUpload = () => {
    backInputRef.current.click();
  };

  const removeFrontImage = () => {
    setFormData(prev => ({
      ...prev,
      frontImage: null,
      frontPreview: null
    }));
    if (frontInputRef.current) {
      frontInputRef.current.value = '';
    }
  };

  const removeBackImage = () => {
    setFormData(prev => ({
      ...prev,
      backImage: null,
      backPreview: null
    }));
    if (backInputRef.current) {
      backInputRef.current.value = '';
    }
  };

  const handleScanSerial = () => {
    setScanning(true);
    // Simulate scanning - in real app, this would use camera API
    setTimeout(() => {
      const scannedNumber = 'SN' + Math.floor(Math.random() * 10000000000);
      setFormData(prev => ({
        ...prev,
        serialNumber: scannedNumber
      }));
      setScanning(false);
      alert(`Scanned: ${scannedNumber}`);
    }, 2000);
  };

  const nextStep = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.contactNumber) {
        alert('Please fill all required fields');
        return;
      }
      if (!formData.email.includes('@')) {
        alert('Please enter a valid email address');
        return;
      }
      if (!formData.contactNumber.match(/^0[0-9]{9}$/)) {
        alert('Please enter a valid phone number (e.g., 0712345678)');
        return;
      }
    }
    
    if (step === 2) {
      if (!formData.frontPreview || !formData.backPreview) {
        alert('Please upload both front and back images of your ID');
        return;
      }
    }
    
    if (step === 3) {
      if (!formData.package || !formData.mpesaNumber || !formData.serialNumber || !formData.paymentNumber) {
        alert('Please fill all payment details');
        return;
      }
      if (!formData.mpesaNumber.match(/^0[0-9]{9}$/)) {
        alert('Please enter a valid M-Pesa number (e.g., 0712345678)');
        return;
      }
    }
    
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    const customer = {
      id: Date.now(),
      name: formData.fullName,
      email: formData.email,
      contactNumber: formData.contactNumber,
      faibaNumber: formData.serialNumber,
      package: formData.package,
      mpesaNumber: formData.mpesaNumber,
      paymentNumber: formData.paymentNumber,
      dateCreated: new Date().toISOString(),
      frontImage: formData.frontPreview,
      backImage: formData.backPreview
    };
    
    addCustomer(customer);
    setMessage('Customer registered successfully!');
    setTimeout(() => {
      navigate('/customers');
    }, 1500);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="step-content">
            <h2>Step 1: Identity Information</h2>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter full name"
              />
            </div>
            
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter email address"
              />
            </div>
            
            <div className="form-group">
              <label>Contact Number *</label>
              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                required
                placeholder="07XXXXXXXX"
              />
              <small style={{ color: '#666', fontSize: '12px' }}>Format: 07XXXXXXXX (10 digits)</small>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="step-content">
            <h2>Step 2: Document Upload</h2>
            <div className="upload-section">
              <div className="upload-box">
                <label>Front Side (ID/Passport) *</label>
                <div className="image-preview-container" onClick={triggerFrontUpload}>
                  {formData.frontPreview ? (
                    <>
                      <img src={formData.frontPreview} alt="Front" className="image-preview" />
                      <button 
                        type="button" 
                        className="btn-remove-image"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFrontImage();
                        }}
                      >
                        ✕ Remove
                      </button>
                    </>
                  ) : (
                    <div className="upload-placeholder">
                      <span>📸</span>
                      <p>Click to upload front side</p>
                      <small>JPEG, PNG, GIF (Max 5MB)</small>
                    </div>
                  )}
                </div>
                <input
                  ref={frontInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'front')}
                  style={{ display: 'none' }}
                />
                <button type="button" onClick={triggerFrontUpload} className="btn-upload-doc">
                  {formData.frontPreview ? 'Change Front Side' : 'Upload Front Side'}
                </button>
              </div>
              
              <div className="upload-box">
                <label>Back Side (ID/Passport) *</label>
                <div className="image-preview-container" onClick={triggerBackUpload}>
                  {formData.backPreview ? (
                    <>
                      <img src={formData.backPreview} alt="Back" className="image-preview" />
                      <button 
                        type="button" 
                        className="btn-remove-image"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeBackImage();
                        }}
                      >
                        ✕ Remove
                      </button>
                    </>
                  ) : (
                    <div className="upload-placeholder">
                      <span>📸</span>
                      <p>Click to upload back side</p>
                      <small>JPEG, PNG, GIF (Max 5MB)</small>
                    </div>
                  )}
                </div>
                <input
                  ref={backInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'back')}
                  style={{ display: 'none' }}
                />
                <button type="button" onClick={triggerBackUpload} className="btn-upload-doc">
                  {formData.backPreview ? 'Change Back Side' : 'Upload Back Side'}
                </button>
              </div>
            </div>
          </div>
        );
        
      case 3:
        const selectedPackage = packages.find(p => p.name === formData.package);
        return (
          <div className="step-content">
            <h2>Step 3: Payment Details</h2>
            <div className="form-group">
              <label>Select Package *</label>
              <select name="package" value={formData.package} onChange={handleChange} required>
                <option value="">Select a package</option>
                {packages.map(pkg => (
                  <option key={pkg.id} value={pkg.name}>
                    {pkg.name} - {pkg.price} ({pkg.data})
                  </option>
                ))}
              </select>
              {selectedPackage && (
                <div className="package-details">
                  <p><strong>Package Details:</strong></p>
                  <p>💰 Price: {selectedPackage.price}</p>
                  <p>📊 Data: {selectedPackage.data}</p>
                  <p>⏱️ Validity: {selectedPackage.validity}</p>
                </div>
              )}
            </div>
            
            <div className="form-group">
              <label>M-Pesa Number *</label>
              <input
                type="tel"
                name="mpesaNumber"
                value={formData.mpesaNumber}
                onChange={handleChange}
                required
                placeholder="07XXXXXXXX"
              />
              <small style={{ color: '#666', fontSize: '12px' }}>M-Pesa number used for payment</small>
            </div>
            
            <div className="form-group">
              <label>Serial Number (Faiba Number) *</label>
              <div className="serial-input-group">
                <input
                  type="text"
                  name="serialNumber"
                  value={formData.serialNumber}
                  onChange={handleChange}
                  required
                  placeholder="Scan or enter serial number"
                />
                <button type="button" onClick={handleScanSerial} className="btn-scan" disabled={scanning}>
                  {scanning ? '⏳ Scanning...' : '📷 Scan'}
                </button>
              </div>
              <small style={{ color: '#666', fontSize: '12px' }}>Scan the QR code or enter manually</small>
            </div>
            
            <div className="form-group">
              <label>Payment Reference Number *</label>
              <input
                type="text"
                name="paymentNumber"
                value={formData.paymentNumber}
                onChange={handleChange}
                required
                placeholder="Enter M-Pesa transaction code (e.g., QWE123456)"
              />
            </div>
          </div>
        );
        
      case 4:
        const selectedPkg = packages.find(p => p.name === formData.package);
        return (
          <div className="step-content">
            <h2>Step 4: Summary & Confirmation</h2>
            <div className="summary-card">
              <h3>📋 Customer Information</h3>
              <div className="summary-item">
                <strong>Full Name:</strong> {formData.fullName}
              </div>
              <div className="summary-item">
                <strong>Email:</strong> {formData.email}
              </div>
              <div className="summary-item">
                <strong>Contact Number:</strong> {formData.contactNumber}
              </div>
              
              <h3>📄 Document Upload</h3>
              <div className="summary-images">
                {formData.frontPreview && (
                  <div className="summary-image">
                    <p>Front Side:</p>
                    <img src={formData.frontPreview} alt="Front" />
                  </div>
                )}
                {formData.backPreview && (
                  <div className="summary-image">
                    <p>Back Side:</p>
                    <img src={formData.backPreview} alt="Back" />
                  </div>
                )}
              </div>
              
              <h3>💳 Package & Payment</h3>
              <div className="summary-item">
                <strong>Selected Package:</strong> {formData.package}
              </div>
              {selectedPkg && (
                <>
                  <div className="summary-item">
                    <strong>Price:</strong> {selectedPkg.price}
                  </div>
                  <div className="summary-item">
                    <strong>Data:</strong> {selectedPkg.data}
                  </div>
                  <div className="summary-item">
                    <strong>Validity:</strong> {selectedPkg.validity}
                  </div>
                </>
              )}
              <div className="summary-item">
                <strong>M-Pesa Number:</strong> {formData.mpesaNumber}
              </div>
              <div className="summary-item">
                <strong>Serial/Faiba Number:</strong> {formData.serialNumber}
              </div>
              <div className="summary-item">
                <strong>Payment Reference:</strong> {formData.paymentNumber}
              </div>
            </div>
            
            <div className="alert alert-info" style={{ marginTop: '20px' }}>
              <strong>Please verify all information before submitting.</strong>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">New Customer Registration</h1>
      
      {message && <div className="alert alert-success">{message}</div>}
      
      <div className="stepper">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>
          <div className="step-number">1</div>
          <div className="step-label">Identity</div>
        </div>
        <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>
          <div className="step-number">2</div>
          <div className="step-label">Upload</div>
        </div>
        <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>
          <div className="step-number">3</div>
          <div className="step-label">Payment</div>
        </div>
        <div className={`step-line ${step >= 4 ? 'active' : ''}`}></div>
        <div className={`step ${step >= 4 ? 'active' : ''}`}>
          <div className="step-number">4</div>
          <div className="step-label">Summary</div>
        </div>
      </div>
      
      <form onSubmit={(e) => e.preventDefault()}>
        {renderStep()}
        
        <div className="form-buttons">
          {step > 1 && (
            <button type="button" onClick={prevStep} className="btn-prev">
              ← Previous
            </button>
          )}
          {step < 4 && (
            <button type="button" onClick={nextStep} className="btn-next">
              Next →
            </button>
          )}
          {step === 4 && (
            <button type="button" onClick={handleSubmit} className="btn-submit">
              ✅ Complete Registration
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default NewCustomer;