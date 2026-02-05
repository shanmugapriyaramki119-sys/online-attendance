const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const api = {
    login: async (email, password) => {
        await delay(500);
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) throw new Error("User not found!");
        return user;
    }
};