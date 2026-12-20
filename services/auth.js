// =====================================================
// auth.js  -  very simple login state (saved in the browser)
// Load this file BEFORE shop.js (and in any other page that needs it).
//
// The login page must call:   Auth.login({ id: 1, name: "Ali" })
// The logout button must call: Auth.logout()
// =====================================================
const Auth = {
  KEY: "authUser",

  // Returns the user object, or null if nobody is logged in
  getUser() {
    try {
      const user = JSON.parse(localStorage.getItem(this.KEY));
      return user && (user.id || user.name) ? user : null;
    } catch (error) {
      return null;
    }
  },

  isLoggedIn() {
    return this.getUser() !== null;
  },

  login(user) {
    localStorage.setItem(this.KEY, JSON.stringify(user));
  },

  logout() {
    localStorage.removeItem(this.KEY);
  },
};