export const validatePhoneNumber = (phone) => {
  // Check if phone number starts with +254 and has correct length
  const phoneRegex = /^\+254\d{9}$/;
  
  if (!phone) {
    return { isValid: false, error: 'Phone number is required' };
  }
  
  if (!phoneRegex.test(phone)) {
    return { 
      isValid: false, 
      error: 'Phone number must start with +254 and contain 12 digits total' 
    };
  }
  
  return { isValid: true, error: '' };
};

export const mockLogin = (phone) => {
  // Mock logic: accept +254712345678 as valid
  return phone === '+254712345678';
};