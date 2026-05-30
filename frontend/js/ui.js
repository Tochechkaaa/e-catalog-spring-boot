// DOM Elements
const loginPanel = document.getElementById('login-panel');
const catalogViewElement = document.getElementById('catalog-view');
const productDetailPanel = document.getElementById('product-detail-panel');
const adminPanel = document.getElementById('admin-panel');

const logoutButton = document.getElementById('logout-button');
const gotoAdminPanelButton = document.getElementById('goto-admin-panel-button');
const showLoginButton = document.getElementById('show-login-button');
const cancelLoginButton = document.getElementById('cancel-login-button');
const backToCatalogButton = document.getElementById('back-to-catalog-button');
const backToProductsButton = document.getElementById('back-to-products-button');

const categoryTreeElement = document.getElementById('category-tree');
const productListElement = document.getElementById('product-list');
const catalogTitle = document.getElementById('catalog-title');
const productDetailContent = document.getElementById('product-detail-content');

// Admin elements
const adminCategoryListElement = document.getElementById('admin-category-list');
const adminProductListElement = document.getElementById('admin-product-list');
const categoryFormEl = document.getElementById('category-form');
const productForm = document.getElementById('product-form');
const categoryIdInput = document.getElementById('categoryId');
const categoryNameInput = document.getElementById('categoryName');
const categoryParentIdInput = document.getElementById('categoryParentId');
const productIdInput = document.getElementById('productId');
const productNameInput = document.getElementById('productName');
const productDescriptionInput = document.getElementById('productDescription');
const productPriceInput = document.getElementById('productPrice');
const productImageUrlInput = document.getElementById('productImageUrl');
const productCategoryIdSelect = document.getElementById('productCategoryId');
const saveCategoryButton = document.getElementById('save-category-button');
const saveProductButton = document.getElementById('save-product-button');
const cancelEditCategoryButton = document.getElementById('cancel-edit-category-button');
const cancelEditProductButton = document.getElementById('cancel-edit-product-button');
const adminProductFilterCategorySelect = document.getElementById('admin-product-filter-category');
const adminProductPaginationContainer = document.getElementById('admin-product-pagination');

// State
let currentUserRole = null;
let currentCategoryId = null;
let currentProductPage = 0;

// Show/Hide panels
function showPanel(panel) {
    loginPanel.style.display = 'none';
    catalogViewElement.style.display = 'none';
    productDetailPanel.style.display = 'none';
    adminPanel.style.display = 'none';

    if (panel) {
        panel.style.display = 'block';
    }
}

function showCatalogView() {
    showPanel(catalogViewElement);
}

function showLoginPanel() {
    showPanel(loginPanel);
}

function showProductDetail() {
    showPanel(productDetailPanel);
}

function showAdminPanel() {
    showPanel(adminPanel);
}

// Update UI based on auth state
function updateUIForAuthState(role) {
    currentUserRole = role;

    if (role === 'ADMIN') {
        showLoginButton.style.display = 'none';
        gotoAdminPanelButton.style.display = 'inline-block';
        logoutButton.style.display = 'inline-block';
    } else if (role) {
        showLoginButton.style.display = 'none';
        logoutButton.style.display = 'inline-block';
        gotoAdminPanelButton.style.display = 'none';
    } else {
        showLoginButton.style.display = 'inline-block';
        logoutButton.style.display = 'none';
        gotoAdminPanelButton.style.display = 'none';
    }
}

// Display categories in tree
function displayCategoryTree(categories, parentElement = categoryTreeElement, level = 0) {
    if (!parentElement) return;

    if (level === 0) {
        parentElement.innerHTML = '';
        const allItem = document.createElement('li');
        allItem.textContent = 'Всі товари';
        allItem.dataset.categoryId = '';
        allItem.classList.add('category-item');
        if (!currentCategoryId) {
            allItem.classList.add('active');
        }
        parentElement.appendChild(allItem);
    }

    categories.forEach(category => {
        const li = document.createElement('li');
        li.textContent = category.name;
        li.dataset.categoryId = category.id;
        li.classList.add('category-item');

        if (currentCategoryId == category.id) {
            li.classList.add('active');
        }

        parentElement.appendChild(li);

        if (category.children && category.children.length > 0) {
            const ul = document.createElement('ul');
            li.appendChild(ul);
            displayCategoryTree(category.children, ul, level + 1);
        }
    });
}

// Display products
function displayProducts(products) {
    if (!productListElement) return;

    productListElement.innerHTML = '';

    if (products && products.length > 0) {
        products.forEach(product => {
            const card = createProductCard(product);
            productListElement.appendChild(card);
        });
    } else {
        productListElement.innerHTML = '<p>Товари не знайдено.</p>';
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.dataset.productId = product.id;

    const img = document.createElement('img');
    img.src = product.imageUrl || 'https://via.placeholder.com/300x300?text=No+Image';
    img.alt = product.name;

    const content = document.createElement('div');
    content.classList.add('product-card-content');

    const title = document.createElement('h3');
    title.textContent = product.name;

    const price = document.createElement('div');
    price.classList.add('price');
    price.textContent = `${product.price} грн`;

    const category = document.createElement('div');
    category.classList.add('category');
    category.textContent = product.categoryName;

    content.appendChild(title);
    content.appendChild(price);
    content.appendChild(category);

    card.appendChild(img);
    card.appendChild(content);

    return card;
}

// Display product detail
function displayProductDetail(product) {
    if (!productDetailContent) return;

    productDetailContent.innerHTML = `
        <div class="product-detail">
            <img src="${product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'}" alt="${product.name}">
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <div class="category">Категорія: ${product.categoryName}</div>
                <div class="price">${product.price} грн</div>
                <div class="description">
                    <h3>Опис:</h3>
                    <p>${product.description || 'Опис відсутній'}</p>
                </div>
            </div>
        </div>
    `;
}

// Populate category selects
function populateCategorySelects(categories) {
    if (categoryParentIdInput) {
        categoryParentIdInput.innerHTML = '<option value="">-- Без батьківської --</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = cat.name;
            categoryParentIdInput.appendChild(option);
        });
    }

    if (productCategoryIdSelect) {
        productCategoryIdSelect.innerHTML = '<option value="">-- Оберіть категорію --</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = cat.name;
            productCategoryIdSelect.appendChild(option);
        });
    }

    if (adminProductFilterCategorySelect) {
        adminProductFilterCategorySelect.innerHTML = '<option value="">-- Всі категорії --</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = cat.name;
            adminProductFilterCategorySelect.appendChild(option);
        });
    }
}

// Display admin categories
function displayAdminCategories(categories) {
    if (!adminCategoryListElement) return;

    adminCategoryListElement.innerHTML = '';

    if (categories && categories.length > 0) {
        categories.forEach(category => {
            adminCategoryListElement.appendChild(createAdminCategoryListItem(category, 0));
        });
    } else {
        adminCategoryListElement.innerHTML = '<li>Категорії відсутні.</li>';
    }
}

function createAdminCategoryListItem(category, level) {
    const listItem = document.createElement('li');
    listItem.style.marginLeft = `${level * 20}px`;

    const nameContainer = document.createElement('div');
    nameContainer.classList.add('admin-category-name-container');
    nameContainer.textContent = `${category.name} (ID: ${category.id})`;
    listItem.appendChild(nameContainer);

    const controlsDiv = document.createElement('div');
    controlsDiv.classList.add('admin-category-controls');

    const editButton = document.createElement('button');
    editButton.textContent = 'Редагувати';
    editButton.classList.add('edit-category-btn');
    editButton.dataset.categoryId = category.id;
    editButton.dataset.categoryName = category.name;
    editButton.dataset.categoryParentId = category.parentId || '';
    controlsDiv.appendChild(editButton);

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Видалити';
    deleteButton.classList.add('delete-category-btn');
    deleteButton.dataset.categoryId = category.id;
    controlsDiv.appendChild(deleteButton);

    listItem.appendChild(controlsDiv);

    if (category.children && category.children.length > 0) {
        const subList = document.createElement('ul');
        category.children.forEach(childCategory =>
            subList.appendChild(createAdminCategoryListItem(childCategory, level + 1))
        );
        listItem.appendChild(subList);
    }

    return listItem;
}

// Display admin products
function displayAdminProducts(productsPage) {
    if (!adminProductListElement) return;

    adminProductListElement.innerHTML = '';

    const products = productsPage.content;

    if (products && products.length > 0) {
        products.forEach(product => {
            const listItem = document.createElement('li');

            const nameContainer = document.createElement('div');
            nameContainer.classList.add('admin-product-name-container');
            nameContainer.textContent = `${product.name} - ${product.price} грн (Категорія: ${product.categoryName})`;
            listItem.appendChild(nameContainer);

            const controlsDiv = document.createElement('div');
            controlsDiv.classList.add('admin-product-controls');

            const editButton = document.createElement('button');
            editButton.textContent = 'Редагувати';
            editButton.classList.add('edit-product-btn');
            editButton.dataset.productId = product.id;
            controlsDiv.appendChild(editButton);

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Видалити';
            deleteButton.classList.add('delete-product-btn');
            deleteButton.dataset.productId = product.id;
            controlsDiv.appendChild(deleteButton);

            listItem.appendChild(controlsDiv);
            adminProductListElement.appendChild(listItem);
        });
    } else {
        adminProductListElement.innerHTML = '<li>Товари відсутні.</li>';
    }

    renderAdminProductPagination(productsPage);
}

function renderAdminProductPagination(productsPage) {
    if (!adminProductPaginationContainer) return;

    adminProductPaginationContainer.innerHTML = '';

    const currentPage = productsPage.number;
    const totalPages = productsPage.totalPages;

    if (totalPages <= 1) return;

    const prevButton = document.createElement('button');
    prevButton.textContent = '← Попередня';
    prevButton.disabled = productsPage.first;
    prevButton.dataset.page = currentPage - 1;
    prevButton.classList.add('admin-pagination-btn');
    adminProductPaginationContainer.appendChild(prevButton);

    const pageInfo = document.createElement('span');
    pageInfo.textContent = ` Сторінка ${currentPage + 1} з ${totalPages} `;
    pageInfo.style.margin = "0 10px";
    adminProductPaginationContainer.appendChild(pageInfo);

    const nextButton = document.createElement('button');
    nextButton.textContent = 'Наступна →';
    nextButton.disabled = productsPage.last;
    nextButton.dataset.page = currentPage + 1;
    nextButton.classList.add('admin-pagination-btn');
    adminProductPaginationContainer.appendChild(nextButton);
}

function populateProductFormForEdit(product) {
    if (!productForm || !productIdInput || !productNameInput
        || !productDescriptionInput || !productPriceInput
        || !productImageUrlInput || !productCategoryIdSelect
        || !cancelEditProductButton || !saveProductButton) return;

    productIdInput.value = product.id;
    productNameInput.value = product.name;
    productDescriptionInput.value = product.description || '';
    productPriceInput.value = typeof product.price === 'number' ? product.price.toFixed(2) : '';
    productImageUrlInput.value = product.imageUrl || '';
    productCategoryIdSelect.value = product.categoryId;

    saveProductButton.textContent = 'Оновити товар';
    cancelEditProductButton.style.display = 'inline-block';

    if (productForm) productForm.scrollIntoView({ behavior: 'smooth' });
}

function resetProductForm() {
    if (!productForm || !productIdInput || !saveProductButton
        || !cancelEditProductButton || !productCategoryIdSelect) return;

    if (productForm) productForm.reset();
    if (productIdInput) productIdInput.value = '';
    if (saveProductButton) saveProductButton.textContent = 'Зберегти товар';
    if (cancelEditProductButton) cancelEditProductButton.style.display = 'none';
    if (productCategoryIdSelect) productCategoryIdSelect.selectedIndex = 0;
}

function populateCategoryFormForEdit(category) {
    if (!categoryFormEl || !categoryIdInput || !categoryNameInput
        || !categoryParentIdInput || !cancelEditCategoryButton || !saveCategoryButton) return;

    categoryIdInput.value = category.id;
    categoryNameInput.value = category.name;
    categoryParentIdInput.value = category.parentId || '';

    saveCategoryButton.textContent = 'Оновити категорію';
    cancelEditCategoryButton.style.display = 'inline-block';

    if (categoryFormEl) categoryFormEl.scrollIntoView({ behavior: 'smooth' });
}

function resetCategoryForm() {
    if (!categoryFormEl || !categoryIdInput || !saveCategoryButton
        || !cancelEditCategoryButton) return;

    if (categoryFormEl) categoryFormEl.reset();
    if (categoryIdInput) categoryIdInput.value = '';
    if (saveCategoryButton) saveCategoryButton.textContent = 'Зберегти категорію';
    if (cancelEditCategoryButton) cancelEditCategoryButton.style.display = 'none';
}
