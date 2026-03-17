import api from "../API/api";

class AuthService {
  // Login user
  async login(credentials) {
    try {
      const response = await api.post("/login", credentials);
      const { token, user } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
      }

      return { success: true, user, token };
    } catch (error) {
      const message =
        error.response?.data?.message || "Login failed. Please try again.";
      return { success: false, message };
    }
  }

  // Register new user
  async register(userData) {
    try {
      // Transform data to match API expectations
      const registrationData = {
        firstName: userData.firstName.trim(),
        lastName: userData.lastName.trim(),
        email: userData.email.trim(),
        mobileNumber: `${userData.countryCode}${userData.mobileNumber}`,
        password: userData.password.trim(),
      };

      const response = await api.post("/register", registrationData);
      
      // Debug log to check data being sent
      console.log(registrationData); 
      
      return { success: true, data: response.data };
    } catch (error) {
      console.error("Registration error:", error);
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Registration failed. Please try again.";
      return { success: false, message };
    }
  }

  // Verify email with token
  async verifyEmail(token) {
    try {
      const response = await api.post("/email/verify", token);
      
      // Debug log to check Email verification response
      console.log("Email has been verified.");
      return { success: true, data: response.data };
    } catch (error) {
      const message =
        error.response?.data?.message || "Email verification failed.";
      return { success: false, message };
    }
  }

  // Get current user profile
  async getCurrentUser() {
    try {
      const response = await api.get("/auth/me");
      return { success: true, user: response.data };
    } catch (error) {
      return { success: false, message: "Failed to fetch user data" };
    }
  }

  // Logout user
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem("token");
  }

  // Get stored user data
  getUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }

  // Create organisation
  async createOrganisation({email, values}) {
    try {  
      const account = {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: `${values.countryCode}${values.phone}`,
        website: values.website.trim()
      };
      const response = await api.post("/account/add", {email, account});
      
      // Debug log to check data being sent
      console.log(email, account); 
      return { success: true, data: response.data };
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to create organisation.";
      return { success: false, message };
    }
  }

  // Get organisation details
  async getOrganisation(accountID) {
    try {
      const response = await api.get(`/account/${accountID}`);
      return { success: true, organisation: response.data };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to fetch organisation details.";
      return { success: false, message };
    }
  }
}

export default new AuthService();
