// Admin Configuration
// Change these settings as needed

export const ADMIN_CONFIG = {
  // Default admin password - CHANGE THIS TO YOUR DESIRED PASSWORD
  PASSWORD: 'admin123',
  
  // Session timeout in minutes (how long admin stays logged in)
  SESSION_TIMEOUT: 30,
  
  // Maximum login attempts before temporary lockout
  MAX_LOGIN_ATTEMPTS: 3,
  
  // Lockout duration in minutes
  LOCKOUT_DURATION: 5
};

// Instructions for changing the password:
// 1. Change the PASSWORD value above
// 2. Share the new password only with authorized teachers/admins
// 3. Students will not be able to access the admin panel without the password

export default ADMIN_CONFIG; 