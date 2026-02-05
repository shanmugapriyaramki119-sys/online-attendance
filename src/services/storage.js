export const loadData = (key) => {
    try {
        const serializedData = localStorage.getItem(key);
        if (serializedData === null) {
            return []; 
        }
        return JSON.parse(serializedData);
    } catch (err) {
        return [];
    }
};


export const saveData = (key, data) => {
    try {
        const serializedData = JSON.stringify(data);
        localStorage.setItem(key, serializedData);
    } catch (err) {
        console.error("Error saving data", err);
    }
};


export const removeData = (key) => {
    localStorage.removeItem(key);
};