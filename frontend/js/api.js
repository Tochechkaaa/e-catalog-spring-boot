const API_BASE_URL = 'http://localhost:8080/api';

// Auth API
async function login(username, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ username, password })
    });
    return await response.json();
}

async function logout() {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
    });
    return await response.json();
}

async function checkAuth() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/check`, {
            credentials: 'include'
        });
        return await response.json();
    } catch (error) {
        return { message: 'Not authenticated', role: null };
    }
}

// Category API
async function getAllCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);
    return await response.json();
}

async function getAllCategoriesFlat() {
    const response = await fetch(`${API_BASE_URL}/categories/flat`);
    return await response.json();
}

async function getCategoryById(id) {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`);
    return await response.json();
}

async function createCategory(categoryData) {
    const response = await fetch(`${API_BASE_URL}/admin/categories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(categoryData)
    });
    return await response.json();
}

async function updateCategory(id, categoryData) {
    const response = await fetch(`${API_BASE_URL}/admin/categories/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(categoryData)
    });
    return await response.json();
}

async function deleteCategory(id) {
    const response = await fetch(`${API_BASE_URL}/admin/categories/${id}`, {
        method: 'DELETE',
        credentials: 'include'
    });
    return await response.json();
}

// Product API
async function getAllProducts(page = 0, size = 10) {
    const response = await fetch(`${API_BASE_URL}/products?page=${page}&size=${size}`);
    return await response.json();
}

async function getProductsByCategory(categoryId, page = 0, size = 10) {
    const response = await fetch(`${API_BASE_URL}/products/category/${categoryId}?page=${page}&size=${size}`);
    return await response.json();
}

async function getProductById(id) {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    return await response.json();
}

async function getAdminProducts(page = 0, size = 10, categoryId = null) {
    let url = `${API_BASE_URL}/admin/products?page=${page}&size=${size}`;
    if (categoryId) {
        url += `&categoryId=${categoryId}`;
    }
    const response = await fetch(url, {
        credentials: 'include'
    });
    return await response.json();
}

async function createProduct(productData) {
    const response = await fetch(`${API_BASE_URL}/admin/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(productData)
    });
    return await response.json();
}

async function updateProduct(id, productData) {
    const response = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(productData)
    });
    return await response.json();
}

async function deleteProduct(id) {
    const response = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
        method: 'DELETE',
        credentials: 'include'
    });
    return await response.json();
}
