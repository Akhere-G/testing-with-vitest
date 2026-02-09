export function validateUser(username, password) {
    if (!username || !username.trim()) {
        return "Username is missing";
    } else if (username.length > 50) {
        return "User name must be 50 characters or less";
    }

    if (!password || !password.trim()) {
        return "Password is missing";
    } else if (password.length > 50) {
        return "Password must be 50 characters or less";
    }
}