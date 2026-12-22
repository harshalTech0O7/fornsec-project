export const INQUIRY_TYPES = ["Digital Forensic Investigation", "Corporate Fraud Investigation", "Ransomware Investigation", "Legal Litigation Support", "Digital Forensics Readiness Assessment", "IR Forensic Retainer Service", "VAPT Services", "Cyber Security Audit (RBI/SEBI aligned)", "Cloud Security Assessment", "Performance Testing", "Ransomware Readiness Assessment", "BCP & DR Compliance", "DPDP Act 2023 Compliance", "ISO 27001/9001 Compliance", "GDPR Compliance", "HIPAA Compliance", "SOC 2 Compliance", "PCI DSS Compliance", "SAR-DL System Audit", "Training Program", "Other"];

/* Client-side consultation form validation */
export function validateConsultationForm(data) {
  const errors = {};
  const firstName = String(data.firstName || '').trim();
  const lastName = String(data.lastName || '').trim();
  const email = String(data.email || '').trim();
  const phone = String(data.phone || '').trim();
  const inquiryType = String(data.inquiryType || '').trim();
  const message = String(data.message || '').trim();

  if (!firstName) errors.firstName = 'Enter your first name.';
  else if (firstName.length < 2) errors.firstName = 'First name must be at least 2 characters.';
  else if (firstName.length > 100) errors.firstName = 'First name must be 100 characters or fewer.';

  if (!lastName) errors.lastName = 'Enter your last name.';
  else if (lastName.length < 2) errors.lastName = 'Last name must be at least 2 characters.';
  else if (lastName.length > 100) errors.lastName = 'Last name must be 100 characters or fewer.';

  if (!email) errors.email = 'Enter your email address.';
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) errors.email = 'Enter a valid email address.';

  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone) errors.phone = 'Enter your phone number.';
  else if (phone.length > 32 || !/^[\d+().\s-]+$/.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number with 10 to 15 digits.';
  }

  if (!inquiryType) errors.inquiryType = 'Select an inquiry type.';
  else if (!INQUIRY_TYPES.includes(inquiryType)) {
    errors.inquiryType = 'Select a valid inquiry type.';
  }

  if (!message) errors.message = 'Enter a message for the FORnSEC team.';
  else if (message.length < 10) errors.message = 'Please add at least 10 characters to your message.';
  else if (message.length > 2000) errors.message = 'Message must be 2000 characters or fewer.';

  return { valid: Object.keys(errors).length === 0, errors };
}
