// Auth module
function login(user, pass) { return user && pass; }
function logout() { return true; }
function validateSession(token) { return !!token; }
