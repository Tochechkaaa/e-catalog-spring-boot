// Initialize app
document.addEventListener('DOMContentLoaded', async () => {
    console.log('APP.JS: Ініціалізація додатку...');

    // Check authentication
    const authResponse = await checkAuth();
    updateUIForAuthState(authResponse.role);

    // Load initial data
    await loadCategories();
    await loadProducts();

    // Show catalog view by default
    showCatalogView();

    console.log('APP.JS: Додаток ініціалізовано.');
});

// Load categories
async function loadCategories() {
    try {
        const categories = await getAllCategories();
        displayCategoryTree(categories);

        const flatCategories = await getAllCategoriesFlat();
        populateCategorySelects(flatCategories);
    } catch (error) {
        console.error('Помилка завантаження категорій:', error);
    }
}

// Load products
async function loadProducts(categoryId = null) {
    try {
        let productsPage;
        if (categoryId) {
            productsPage = await getProductsByCategory(categoryId, 0, 100);
            const category = await getCategoryById(categoryId);
            catalogTitle.textContent = `Категорія: ${category.name}`;
        } else {
            productsPage = await getAllProducts(0, 100);
            catalogTitle.textContent = 'Всі товари';
        }

        displayProducts(productsPage.content);
        currentCategoryId = categoryId;
    } catch (error) {
        console.error('Помилка завантаження товарів:', error);
    }
}

// Event Listeners

// Login form
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        try {
            const response = await login(username, password);
            if (response.role) {
                alert('Вхід успішний!');
                updateUIForAuthState(response.role);
                showCatalogView();
                loginForm.reset();
            } else {
                alert(response.message || 'Помилка входу');
            }
        } catch (error) {
            console.error('Помилка входу:', error);
            alert('Помилка входу');
        }
    });
}

// Show login button
if (showLoginButton) {
    showLoginButton.addEventListener('click', () => {
        showLoginPanel();
    });
}

// Cancel login button
if (cancelLoginButton) {
    cancelLoginButton.addEventListener('click', () => {
        showCatalogView();
    });
}

// Logout button
if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
        try {
            await logout();
            updateUIForAuthState(null);
            showCatalogView();
            alert('Ви вийшли з системи');
        } catch (error) {
            console.error('Помилка виходу:', error);
        }
    });
}

// Go to admin panel button
if (gotoAdminPanelButton) {
    gotoAdminPanelButton.addEventListener('click', async () => {
        showAdminPanel();
        await loadAdminData();
    });
}

// Back to catalog button
if (backToCatalogButton) {
    backToCatalogButton.addEventListener('click', () => {
        showCatalogView();
    });
}

// Back to products button
if (backToProductsButton) {
    backToProductsButton.addEventListener('click', () => {
        showCatalogView();
    });
}

// Category tree click
if (categoryTreeElement) {
    categoryTreeElement.addEventListener('click', async (e) => {
        if (e.target.classList.contains('category-item')) {
            const categoryId = e.target.dataset.categoryId;

            // Remove active class from all items
            document.querySelectorAll('.category-item').forEach(item => {
                item.classList.remove('active');
            });

            // Add active class to clicked item
            e.target.classList.add('active');

            // Load products for this category
            await loadProducts(categoryId || null);
        }
    });
}

// Product card click
if (productListElement) {
    productListElement.addEventListener('click', async (e) => {
        const card = e.target.closest('.product-card');
        if (card) {
            const productId = card.dataset.productId;
            try {
                const product = await getProductById(productId);
                displayProductDetail(product);
                showProductDetail();
            } catch (error) {
                console.error('Помилка завантаження деталей товару:', error);
            }
        }
    });
}

// Admin functions
async function loadAdminData() {
    try {
        const categories = await getAllCategories();
        displayAdminCategories(categories);

        const flatCategories = await getAllCategoriesFlat();
        populateCategorySelects(flatCategories);

        await loadAndDisplayAdminProducts(0);
    } catch (error) {
        console.error('Помилка завантаження адмін даних:', error);
    }
}

async function loadAndDisplayAdminProducts(page = 0, categoryId = null) {
    try {
        const productsPage = await getAdminProducts(page, 10, categoryId);
        displayAdminProducts(productsPage);
        currentProductPage = page;
    } catch (error) {
        console.error('Помилка завантаження товарів для адміна:', error);
    }
}

// Category form submit
if (categoryFormEl) {
    categoryFormEl.addEventListener('submit', async (e) => {
        e.preventDefault();

        const categoryId = categoryIdInput.value;
        const categoryData = {
            name: categoryNameInput.value,
            parentId: categoryParentIdInput.value ? parseInt(categoryParentIdInput.value) : null
        };

        try {
            if (categoryId) {
                await updateCategory(categoryId, categoryData);
                alert('Категорію оновлено!');
            } else {
                await createCategory(categoryData);
                alert('Категорію створено!');
            }

            resetCategoryForm();
            await loadAdminData();
            await loadCategories();
        } catch (error) {
            console.error('Помилка збереження категорії:', error);
            alert('Помилка збереження категорії');
        }
    });
}

// Cancel edit category button
if (cancelEditCategoryButton) {
    cancelEditCategoryButton.addEventListener('click', () => {
        resetCategoryForm();
    });
}

// Admin category list - edit and delete
if (adminCategoryListElement) {
    adminCategoryListElement.addEventListener('click', async (e) => {
        if (e.target.classList.contains('edit-category-btn')) {
            const categoryId = e.target.dataset.categoryId;
            const categoryName = e.target.dataset.categoryName;
            const categoryParentId = e.target.dataset.categoryParentId;

            populateCategoryFormForEdit({
                id: categoryId,
                name: categoryName,
                parentId: categoryParentId
            });
        }

        if (e.target.classList.contains('delete-category-btn')) {
            const categoryId = e.target.dataset.categoryId;
            if (confirm('Ви впевнені, що хочете видалити цю категорію?')) {
                try {
                    await deleteCategory(categoryId);
                    alert('Категорію видалено!');
                    await loadAdminData();
                    await loadCategories();
                } catch (error) {
                    console.error('Помилка видалення категорії:', error);
                    alert('Помилка видалення категорії. Можливо, вона містить товари.');
                }
            }
        }
    });
}

// Product form submit
if (productForm) {
    productForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const productId = productIdInput.value;
        const productData = {
            name: productNameInput.value,
            description: productDescriptionInput.value,
            price: parseFloat(productPriceInput.value),
            imageUrl: productImageUrlInput.value,
            categoryId: parseInt(productCategoryIdSelect.value)
        };

        try {
            if (productId) {
                await updateProduct(productId, productData);
                alert('Товар оновлено!');
            } else {
                await createProduct(productData);
                alert('Товар створено!');
            }

            resetProductForm();
            const categoryIdForFilter = adminProductFilterCategorySelect.value ?
                parseInt(adminProductFilterCategorySelect.value) : null;
            await loadAndDisplayAdminProducts(0, categoryIdForFilter);
            await loadProducts(currentCategoryId);
        } catch (error) {
            console.error('Помилка збереження товару:', error);
            alert('Помилка збереження товару');
        }
    });
}

// Cancel edit product button
if (cancelEditProductButton) {
    cancelEditProductButton.addEventListener('click', () => {
        resetProductForm();
    });
}

// Admin product list - edit and delete
if (adminProductListElement) {
    adminProductListElement.addEventListener('click', async (e) => {
        if (e.target.classList.contains('edit-product-btn')) {
            const productId = e.target.dataset.productId;
            try {
                const product = await getProductById(productId);
                populateProductFormForEdit(product);
            } catch (error) {
                console.error('Помилка завантаження товару:', error);
            }
        }

        if (e.target.classList.contains('delete-product-btn')) {
            const productId = e.target.dataset.productId;
            if (confirm('Ви впевнені, що хочете видалити цей товар?')) {
                try {
                    await deleteProduct(productId);
                    alert('Товар видалено!');
                    const categoryIdForFilter = adminProductFilterCategorySelect.value ?
                        parseInt(adminProductFilterCategorySelect.value) : null;
                    await loadAndDisplayAdminProducts(currentProductPage, categoryIdForFilter);
                    await loadProducts(currentCategoryId);
                } catch (error) {
                    console.error('Помилка видалення товару:', error);
                    alert('Помилка видалення товару');
                }
            }
        }
    });
}

// Admin product filter
if (adminProductFilterCategorySelect) {
    adminProductFilterCategorySelect.addEventListener('change', async () => {
        const categoryId = adminProductFilterCategorySelect.value ?
            parseInt(adminProductFilterCategorySelect.value) : null;
        await loadAndDisplayAdminProducts(0, categoryId);
    });
}

// Admin product pagination
if (adminProductPaginationContainer) {
    adminProductPaginationContainer.addEventListener('click', async (e) => {
        const target = e.target.closest('.admin-pagination-btn');

        if (target && !target.disabled) {
            const pageToGo = parseInt(target.dataset.page, 10);
            const categoryIdForFilter = adminProductFilterCategorySelect.value ?
                parseInt(adminProductFilterCategorySelect.value) : null;
            await loadAndDisplayAdminProducts(pageToGo, categoryIdForFilter);
        }
    });
}
