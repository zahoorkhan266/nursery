const API_URL = 'http://localhost:3000/users';

const getAllUsers = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch users');
        return await response.json();
    } catch (error) {
        console.error('Error reading user database:', error);
        return [];
    }
};

const getUserById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('User not found');
    return await response.json();
};

export const userService = {
    getAllUsers,
    getUserById,

    findUserByEmail: async (email) => {
        const users = await getAllUsers();
        return users.find(user => user.email === email);
    },

    createUser: async (userData) => {
        const users = await getAllUsers();
        if (users.find(user => user.email === userData.email)) {
            throw new Error('User with this email already exists');
        }

        // Generate sequential string ID
        const ids = users.map(u => parseInt(u.id)).filter(n => !isNaN(n));
        const maxId = ids.length > 0 ? Math.max(...ids) : 0;
        const newId = (maxId + 1).toString();

        const newUser = {
            id: newId,
            ...userData,
            cart: [], // Initialize empty cart
            orders: [], // Initialize empty orders
            createdAt: new Date().toISOString()
        };

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser),
        });

        if (!response.ok) {
            throw new Error('Failed to save user');
        }

        return await response.json();
    },

    updateUser: async (id, data) => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH', // Use PATCH to update only changed fields
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to update user');
        }

        return await response.json();
    },

    addOrderToUser: async (userId, orderData) => {
        // Fetch current user to get existing orders
        const user = await getUserById(userId);
        const currentOrders = user.orders || [];

        const newOrder = {
            id: Date.now().toString(), // Simple order ID
            date: new Date().toISOString(),
            ...orderData
        };

        const updatedData = {
            orders: [...currentOrders, newOrder],
            cart: [] // Clear cart
        };

        return await userService.updateUser(userId, updatedData);
    },

    validateCredentials: async (email, password) => {
        const users = await getAllUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
            throw new Error('Invalid email or password');
        }
        // Return user without password
        // eslint-disable-next-line no-unused-vars
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
};
