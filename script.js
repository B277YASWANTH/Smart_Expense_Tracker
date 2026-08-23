/* =========================================================
   SMART EXPENSE TRACKER
   COMPLETE JAVASCRIPT
   ========================================================= */

"use strict";

/* =========================================================
   1. APPLICATION CONFIGURATION
   ========================================================= */

const STORAGE_KEYS = {
    transactions: "smartExpense_transactions",
    budget: "smartExpense_budget",
    theme: "smartExpense_theme",
    currency: "smartExpense_currency"
};

const DEFAULT_CURRENCY = "₹";

const CATEGORY_DATA = {
    Food: {
        icon: "fa-utensils",
        color: "#ef4444"
    },

    Shopping: {
        icon: "fa-bag-shopping",
        color: "#8b5cf6"
    },

    Transport: {
        icon: "fa-car",
        color: "#3b82f6"
    },

    Education: {
        icon: "fa-graduation-cap",
        color: "#d4a017"
    },

    Entertainment: {
        icon: "fa-film",
        color: "#ec4899"
    },

    Bills: {
        icon: "fa-file-invoice-dollar",
        color: "#f97316"
    },

    Health: {
        icon: "fa-heart-pulse",
        color: "#14b8a6"
    },

    Travel: {
        icon: "fa-plane",
        color: "#06b6d4"
    },

    Salary: {
        icon: "fa-money-bill-wave",
        color: "#16a34a"
    },

    Freelance: {
        icon: "fa-laptop-code",
        color: "#2563eb"
    },

    Investment: {
        icon: "fa-chart-line",
        color: "#d4a017"
    },

    Gift: {
        icon: "fa-gift",
        color: "#db2777"
    },

    Other: {
        icon: "fa-ellipsis",
        color: "#64748b"
    }
};


/* =========================================================
   2. APPLICATION STATE
   ========================================================= */

let transactions = [];
let monthlyBudget = 0;
let currentCurrency = DEFAULT_CURRENCY;

let editingTransactionId = null;
let deletingTransactionId = null;

let spendingChart = null;
let categoryChart = null;
let incomeExpenseChart = null;


/* =========================================================
   3. DOM HELPER
   ========================================================= */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);


/* =========================================================
   4. DOM ELEMENTS
   ========================================================= */

const pageLoader = $("#pageLoader");

const sidebar = $("#sidebar");
const sidebarOverlay = $("#sidebarOverlay");
const mobileMenuBtn = $("#mobileMenuBtn");

const pageTitle = $("#pageTitle");

const navItems = $$(".nav-item");
const pageSections = $$(".page-section");

const addTransactionBtn = $("#addTransactionBtn");
const sidebarAddBtn = $("#sidebarAddBtn");
const transactionsAddBtn = $("#transactionsAddBtn");
const emptyAddBtn = $("#emptyAddBtn");

const modalOverlay = $("#modalOverlay");

const transactionModal = $("#transactionModal");
const budgetModal = $("#budgetModal");
const deleteModal = $("#deleteModal");

const transactionForm = $("#transactionForm");
const budgetForm = $("#budgetForm");

const closeTransactionModal = $("#closeTransactionModal");
const cancelTransactionBtn = $("#cancelTransactionBtn");

const closeBudgetModal = $("#closeBudgetModal");
const cancelBudgetBtn = $("#cancelBudgetBtn");

const cancelDeleteBtn = $("#cancelDeleteBtn");
const confirmDeleteBtn = $("#confirmDeleteBtn");

const transactionTitle = $("#transactionTitle");
const transactionAmount = $("#transactionAmount");
const transactionCategory = $("#transactionCategory");
const transactionDate = $("#transactionDate");
const paymentMethod = $("#paymentMethod");
const transactionNote = $("#transactionNote");

const transactionModalTitle = $("#transactionModalTitle");
const saveTransactionBtn = $("#saveTransactionBtn");

const formCurrencySymbol = $("#formCurrencySymbol");
const budgetCurrencySymbol = $("#budgetCurrencySymbol");

const transactionSearch = $("#transactionSearch");
const typeFilter = $("#typeFilter");
const categoryFilter = $("#categoryFilter");
const sortFilter = $("#sortFilter");
const clearFiltersBtn = $("#clearFiltersBtn");

const transactionsTableBody = $("#transactionsTableBody");
const recentTransactionsBody = $("#recentTransactionsBody");

const transactionsEmptyState = $("#transactionsEmptyState");
const recentEmptyState = $("#recentEmptyState");

const transactionCount = $("#transactionCount");

const globalSearchBtn = $("#globalSearchBtn");
const globalSearchInput = $("#globalSearchInput");
const searchOverlay = $("#searchOverlay");
const closeSearchBtn = $("#closeSearchBtn");

const themeToggle = $("#themeToggle");
const darkModeSetting = $("#darkModeSetting");

const notificationBtn = $("#notificationBtn");
const notificationPanel = $("#notificationPanel");
const closeNotificationPanel = $("#closeNotificationPanel");
const notificationList = $("#notificationList");
const notificationCount = $("#notificationCount");

const toastContainer = $("#toastContainer");

const currencySetting = $("#currencySetting");

const exportCsvBtn = $("#exportCsvBtn");
const exportDataBtn = $("#exportDataBtn");
const clearAllDataBtn = $("#clearAllDataBtn");

const setBudgetBtn = $("#setBudgetBtn");
const budgetAmount = $("#budgetAmount");

const monthlyBudgetElement = $("#monthlyBudget");
const budgetSpentElement = $("#budgetSpent");
const budgetRemainingElement = $("#budgetRemaining");
const budgetPercentageElement = $("#budgetPercentage");
const budgetProgressFill = $("#budgetProgressFill");
const budgetProgressText = $("#budgetProgressText");

const categoryBudgetList = $("#categoryBudgetList");

const totalBalanceElement = $("#totalBalance");
const totalIncomeElement = $("#totalIncome");
const totalExpensesElement = $("#totalExpenses");
const savingsPercentageElement = $("#savingsPercentage");

const balanceChange = $("#balanceChange");
const incomeChange = $("#incomeChange");
const expenseChange = $("#expenseChange");
const savingsChange = $("#savingsChange");

const categoryTotal = $("#categoryTotal");
const categoryLegend = $("#categoryLegend");

const spendingPeriod = $("#spendingPeriod");

const healthScore = $("#healthScore");
const healthStatus = $("#healthStatus");
const healthMessage = $("#healthMessage");
const healthSavings = $("#healthSavings");
const healthExpenseRatio = $("#healthExpenseRatio");
const healthTransactions = $("#healthTransactions");

const analyticsPeriod = $("#analyticsPeriod");
const topCategories = $("#topCategories");

const categoriesGrid = $("#categoriesGrid");

const notificationDot = $(".notification-dot");


/* =========================================================
   5. INITIALIZATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    loadApplicationData();

    initializeCategories();

    initializeDate();

    initializeTheme();

    initializeCurrency();

    initializeEventListeners();

    renderEverything();

    setTimeout(() => {
        if (pageLoader) {
            pageLoader.classList.add("hidden");
        }
    }, 650);

});


/* =========================================================
   6. LOAD DATA
   ========================================================= */

function loadApplicationData() {

    try {

        const savedTransactions =
            localStorage.getItem(STORAGE_KEYS.transactions);

        const savedBudget =
            localStorage.getItem(STORAGE_KEYS.budget);

        const savedCurrency =
            localStorage.getItem(STORAGE_KEYS.currency);

        if (savedTransactions) {

            const parsed =
                JSON.parse(savedTransactions);

            if (Array.isArray(parsed)) {
                transactions = parsed;
            }

        }

        if (savedBudget) {

            const parsedBudget =
                Number(savedBudget);

            if (Number.isFinite(parsedBudget)) {
                monthlyBudget = parsedBudget;
            }

        }

        if (savedCurrency) {
            currentCurrency = savedCurrency;
        }

    } catch (error) {

        console.error(
            "Error loading saved data:",
            error
        );

        transactions = [];
        monthlyBudget = 0;

    }

}


/* =========================================================
   7. SAVE DATA
   ========================================================= */

function saveTransactions() {

    try {

        localStorage.setItem(
            STORAGE_KEYS.transactions,
            JSON.stringify(transactions)
        );

    } catch (error) {

        console.error(
            "Unable to save transactions:",
            error
        );

        showToast(
            "Unable to save data.",
            "error"
        );

    }

}


function saveBudget() {

    try {

        localStorage.setItem(
            STORAGE_KEYS.budget,
            String(monthlyBudget)
        );

    } catch (error) {

        console.error(
            "Unable to save budget:",
            error
        );

    }

}


/* =========================================================
   8. CATEGORY INITIALIZATION
   ========================================================= */

function initializeCategories() {

    if (!transactionCategory) {
        return;
    }

    transactionCategory.innerHTML =
        `<option value="">Select category</option>`;

    Object.keys(CATEGORY_DATA).forEach((category) => {

        const option =
            document.createElement("option");

        option.value = category;
        option.textContent = category;

        transactionCategory.appendChild(option);

    });


    if (categoryFilter) {

        categoryFilter.innerHTML =
            `<option value="all">All Categories</option>`;

        Object.keys(CATEGORY_DATA).forEach((category) => {

            const option =
                document.createElement("option");

            option.value = category;
            option.textContent = category;

            categoryFilter.appendChild(option);

        });

    }

}


/* =========================================================
   9. DATE INITIALIZATION
   ========================================================= */

function initializeDate() {

    if (!transactionDate) {
        return;
    }

    const today =
        new Date().toISOString().split("T")[0];

    transactionDate.value = today;

    transactionDate.max = today;

}


/* =========================================================
   10. THEME
   ========================================================= */

function initializeTheme() {

    const savedTheme =
        localStorage.getItem(STORAGE_KEYS.theme);

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        if (darkModeSetting) {
            darkModeSetting.checked = true;
        }

    }

    updateThemeIcon();

}


function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    localStorage.setItem(
        STORAGE_KEYS.theme,
        isDark ? "dark" : "light"
    );

    if (darkModeSetting) {
        darkModeSetting.checked = isDark;
    }

    updateThemeIcon();

    renderCharts();

}


function updateThemeIcon() {

    if (!themeToggle) {
        return;
    }

    const icon =
        themeToggle.querySelector("i");

    if (!icon) {
        return;
    }

    const isDark =
        document.body.classList.contains("dark-mode");

    icon.className =
        isDark
            ? "fa-solid fa-sun"
            : "fa-solid fa-moon";

}


/* =========================================================
   11. CURRENCY
   ========================================================= */

function initializeCurrency() {

    if (currencySetting) {
        currencySetting.value = currentCurrency;
    }

    updateCurrencyDisplays();

}


function updateCurrencyDisplays() {

    if (formCurrencySymbol) {
        formCurrencySymbol.textContent =
            currentCurrency;
    }

    if (budgetCurrencySymbol) {
        budgetCurrencySymbol.textContent =
            currentCurrency;
    }

}


function changeCurrency(value) {

    if (!value) {
        return;
    }

    currentCurrency = value;

    localStorage.setItem(
        STORAGE_KEYS.currency,
        currentCurrency
    );

    updateCurrencyDisplays();

    renderEverything();

    showToast(
        `Currency changed to ${currentCurrency}`,
        "success"
    );

}


/* =========================================================
   12. EVENT LISTENERS
   ========================================================= */

function initializeEventListeners() {

    /* Navigation */

    navItems.forEach((item) => {

        item.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                const section =
                    item.dataset.section;

                navigateTo(section);

                closeMobileSidebar();

            }
        );

    });


    /* Other section links */

    $$("[data-section-link]").forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const section =
                    button.dataset.sectionLink;

                navigateTo(section);

            }
        );

    });


    /* Add transaction */

    [
        addTransactionBtn,
        sidebarAddBtn,
        transactionsAddBtn,
        emptyAddBtn
    ].forEach((button) => {

        if (button) {

            button.addEventListener(
                "click",
                () => openTransactionModal()
            );

        }

    });


    /* Transaction modal */

    if (closeTransactionModal) {
        closeTransactionModal.addEventListener(
            "click",
            closeAllModals
        );
    }

    if (cancelTransactionBtn) {
        cancelTransactionBtn.addEventListener(
            "click",
            closeAllModals
        );
    }


    if (transactionForm) {

        transactionForm.addEventListener(
            "submit",
            handleTransactionSubmit
        );

    }


    /* Budget */

    if (setBudgetBtn) {

        setBudgetBtn.addEventListener(
            "click",
            openBudgetModal
        );

    }

    if (closeBudgetModal) {

        closeBudgetModal.addEventListener(
            "click",
            closeAllModals
        );

    }

    if (cancelBudgetBtn) {

        cancelBudgetBtn.addEventListener(
            "click",
            closeAllModals
        );

    }

    if (budgetForm) {

        budgetForm.addEventListener(
            "submit",
            handleBudgetSubmit
        );

    }


    /* Budget quick buttons */

    $$(".budget-suggestions button").forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const amount =
                    Number(button.dataset.budget);

                if (budgetAmount) {
                    budgetAmount.value = amount;
                }

            }
        );

    });


    /* Delete */

    if (cancelDeleteBtn) {

        cancelDeleteBtn.addEventListener(
            "click",
            closeAllModals
        );

    }

    if (confirmDeleteBtn) {

        confirmDeleteBtn.addEventListener(
            "click",
            confirmDelete
        );

    }


    /* Overlay */

    if (modalOverlay) {

        modalOverlay.addEventListener(
            "click",
            closeAllModals
        );

    }


    /* Theme */

    if (themeToggle) {

        themeToggle.addEventListener(
            "click",
            toggleTheme
        );

    }

    if (darkModeSetting) {

        darkModeSetting.addEventListener(
            "change",
            toggleTheme
        );

    }


    /* Currency */

    if (currencySetting) {

        currencySetting.addEventListener(
            "change",
            (event) =>
                changeCurrency(event.target.value)
        );

    }


    /* Search */

    if (globalSearchBtn) {

        globalSearchBtn.addEventListener(
            "click",
            openGlobalSearch
        );

    }

    if (closeSearchBtn) {

        closeSearchBtn.addEventListener(
            "click",
            closeGlobalSearch
        );

    }

    if (globalSearchInput) {

        globalSearchInput.addEventListener(
            "input",
            handleGlobalSearch
        );

    }


    /* Transaction filters */

    [
        transactionSearch,
        typeFilter,
        categoryFilter,
        sortFilter
    ].forEach((element) => {

        if (!element) {
            return;
        }

        element.addEventListener(
            "input",
            renderTransactionsTable
        );

        element.addEventListener(
            "change",
            renderTransactionsTable
        );

    });


    if (clearFiltersBtn) {

        clearFiltersBtn.addEventListener(
            "click",
            clearFilters
        );

    }


    /* CSV */

    if (exportCsvBtn) {

        exportCsvBtn.addEventListener(
            "click",
            exportCSV
        );

    }

    if (exportDataBtn) {

        exportDataBtn.addEventListener(
            "click",
            exportJSON
        );

    }


    /* Clear all */

    if (clearAllDataBtn) {

        clearAllDataBtn.addEventListener(
            "click",
            clearAllData
        );

    }


    /* Notification */

    if (notificationBtn) {

        notificationBtn.addEventListener(
            "click",
            toggleNotificationPanel
        );

    }

    if (closeNotificationPanel) {

        closeNotificationPanel.addEventListener(
            "click",
            () => {

                notificationPanel.classList.remove(
                    "show"
                );

            }
        );

    }


    /* Mobile sidebar */

    if (mobileMenuBtn) {

        mobileMenuBtn.addEventListener(
            "click",
            openMobileSidebar
        );

    }

    if (sidebarOverlay) {

        sidebarOverlay.addEventListener(
            "click",
            closeMobileSidebar
        );

    }


    /* Spending period */

    if (spendingPeriod) {

        spendingPeriod.addEventListener(
            "change",
            renderSpendingChart
        );

    }


    /* Analytics period */

    if (analyticsPeriod) {

        analyticsPeriod.addEventListener(
            "change",
            renderIncomeExpenseChart
        );

    }


    /* Keyboard */

    document.addEventListener(
        "keydown",
        handleKeyboard
    );

}


/* =========================================================
   13. NAVIGATION
   ========================================================= */

function navigateTo(section) {

    if (!section) {
        return;
    }

    pageSections.forEach((page) => {

        page.classList.remove("active");

    });

    navItems.forEach((item) => {

        item.classList.remove("active");

        if (item.dataset.section === section) {
            item.classList.add("active");
        }

    });


    const target =
        document.querySelector(
            `[data-page="${section}"]`
        );

    if (target) {
        target.classList.add("active");
    }


    const titles = {
        dashboard: "Dashboard",
        transactions: "Transactions",
        analytics: "Analytics",
        budget: "Budget Planner",
        categories: "Categories",
        settings: "Settings"
    };

    if (pageTitle) {
        pageTitle.textContent =
            titles[section] || "Dashboard";
    }


    window.history.replaceState(
        null,
        "",
        `#${section}`
    );


    if (section === "analytics") {

        setTimeout(() => {

            renderIncomeExpenseChart();
            renderTopCategories();

        }, 100);

    }


    if (section === "categories") {
        renderCategories();
    }


    if (section === "budget") {
        renderBudget();
    }


    if (section === "dashboard") {

        setTimeout(() => {
            renderCharts();
        }, 100);

    }

}


/* =========================================================
   14. RESTORE HASH
   ========================================================= */

function restoreHashNavigation() {

    const hash =
        window.location.hash.replace("#", "");

    const validSections = [
        "dashboard",
        "transactions",
        "analytics",
        "budget",
        "categories",
        "settings"
    ];

    if (validSections.includes(hash)) {
        navigateTo(hash);
    }

}


/* =========================================================
   15. TRANSACTION MODAL
   ========================================================= */

function openTransactionModal(transaction = null) {

    if (!transactionModal) {
        return;
    }

    editingTransactionId =
        transaction ? transaction.id : null;


    if (transaction) {

        transactionModalTitle.textContent =
            "Edit Transaction";

        saveTransactionBtn.innerHTML =
            `<i class="fa-solid fa-check"></i>
             Update Transaction`;

        transactionTitle.value =
            transaction.title;

        transactionAmount.value =
            transaction.amount;

        transactionCategory.value =
            transaction.category;

        transactionDate.value =
            transaction.date;

        paymentMethod.value =
            transaction.paymentMethod || "UPI";

        transactionNote.value =
            transaction.note || "";


        const radio =
            document.querySelector(
                `input[name="transactionType"][value="${transaction.type}"]`
            );

        if (radio) {
            radio.checked = true;
        }

    } else {

        transactionModalTitle.textContent =
            "Add Transaction";

        saveTransactionBtn.innerHTML =
            `<i class="fa-solid fa-check"></i>
             Save Transaction`;

        transactionForm.reset();

        initializeDate();

        const expenseRadio =
            document.querySelector(
                'input[name="transactionType"][value="expense"]'
            );

        if (expenseRadio) {
            expenseRadio.checked = true;
        }

        const incomeRadio =
            document.querySelector(
                'input[name="transactionType"][value="income"]'
            );

        if (incomeRadio) {
            incomeRadio.checked = false;
        }

    }


    updateCurrencyDisplays();

    showModal(transactionModal);

    setTimeout(() => {

        if (transactionTitle) {
            transactionTitle.focus();
        }

    }, 200);

}


/* =========================================================
   16. HANDLE TRANSACTION SUBMIT
   ========================================================= */

function handleTransactionSubmit(event) {

    event.preventDefault();


    const title =
        transactionTitle.value.trim();

    const amount =
        Number(transactionAmount.value);

    const category =
        transactionCategory.value;

    const date =
        transactionDate.value;

    const method =
        paymentMethod.value;

    const note =
        transactionNote.value.trim();


    const typeElement =
        document.querySelector(
            'input[name="transactionType"]:checked'
        );

    const type =
        typeElement
            ? typeElement.value
            : "expense";


    if (!title) {

        showToast(
            "Please enter a transaction name.",
            "error"
        );

        transactionTitle.focus();

        return;
    }


    if (!Number.isFinite(amount) || amount <= 0) {

        showToast(
            "Please enter a valid amount.",
            "error"
        );

        transactionAmount.focus();

        return;
    }


    if (!category) {

        showToast(
            "Please select a category.",
            "error"
        );

        transactionCategory.focus();

        return;
    }


    if (!date) {

        showToast(
            "Please select a date.",
            "error"
        );

        return;
    }


    if (editingTransactionId) {

        const index =
            transactions.findIndex(
                (item) =>
                    item.id === editingTransactionId
            );


        if (index !== -1) {

            transactions[index] = {
                ...transactions[index],
                title,
                amount,
                category,
                date,
                paymentMethod: method,
                note,
                type
            };

            showToast(
                "Transaction updated successfully.",
                "success"
            );

        }

    } else {

        const newTransaction = {

            id: generateId(),

            title,

            amount,

            category,

            date,

            paymentMethod: method,

            note,

            type,

            createdAt:
                new Date().toISOString()

        };


        transactions.push(newTransaction);

        showToast(
            `${type === "income" ? "Income" : "Expense"} added successfully.`,
            "success"
        );

    }


    saveTransactions();

    closeAllModals();

    renderEverything();

}


/* =========================================================
   17. GENERATE ID
   ========================================================= */

function generateId() {

    return (
        Date.now().toString(36) +
        Math.random()
            .toString(36)
            .substring(2, 9)
    );

}


/* =========================================================
   18. DELETE TRANSACTION
   ========================================================= */

function openDeleteModal(id) {

    deletingTransactionId = id;

    showModal(deleteModal);

}


function confirmDelete() {

    if (!deletingTransactionId) {
        return;
    }


    const exists =
        transactions.some(
            (transaction) =>
                transaction.id === deletingTransactionId
        );


    if (!exists) {

        closeAllModals();

        return;

    }


    transactions =
        transactions.filter(
            (transaction) =>
                transaction.id !== deletingTransactionId
        );


    saveTransactions();

    deletingTransactionId = null;

    closeAllModals();

    renderEverything();

    showToast(
        "Transaction deleted.",
        "success"
    );

}


/* =========================================================
   19. EDIT TRANSACTION
   ========================================================= */

function editTransaction(id) {

    const transaction =
        transactions.find(
            (item) =>
                item.id === id
        );

    if (!transaction) {

        showToast(
            "Transaction not found.",
            "error"
        );

        return;

    }


    openTransactionModal(transaction);

}


/* =========================================================
   20. GET TRANSACTION BY ID
   ========================================================= */

function getTransaction(id) {

    return transactions.find(
        (transaction) =>
            transaction.id === id
    );

}


/* =========================================================
   21. DATE HELPERS
   ========================================================= */

function parseDate(dateString) {

    if (!dateString) {
        return new Date();
    }

    const date =
        new Date(`${dateString}T00:00:00`);

    return Number.isNaN(date.getTime())
        ? new Date()
        : date;

}


function formatDate(dateString) {

    const date =
        parseDate(dateString);

    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


function getMonthKey(date) {

    const d =
        date instanceof Date
            ? date
            : parseDate(date);

    return `${d.getFullYear()}-${String(
        d.getMonth() + 1
    ).padStart(2, "0")}`;

}


/* =========================================================
   22. CURRENT MONTH TRANSACTIONS
   ========================================================= */

function getCurrentMonthTransactions() {

    const now = new Date();

    const currentMonth =
        now.getMonth();

    const currentYear =
        now.getFullYear();


    return transactions.filter(
        (transaction) => {

            const date =
                parseDate(transaction.date);

            return (
                date.getMonth() === currentMonth &&
                date.getFullYear() === currentYear
            );

        }
    );

}


/* =========================================================
   23. CALCULATIONS
   ========================================================= */

function calculateTotals(list = transactions) {

    let income = 0;
    let expenses = 0;


    list.forEach((transaction) => {

        const amount =
            Number(transaction.amount) || 0;


        if (transaction.type === "income") {
            income += amount;
        } else {
            expenses += amount;
        }

    });


    return {
        income,
        expenses,
        balance: income - expenses
    };

}


/* =========================================================
   24. RENDER EVERYTHING
   ========================================================= */

function renderEverything() {

    renderDashboardStats();

    renderRecentTransactions();

    renderTransactionsTable();

    renderCharts();

    renderBudget();

    renderCategories();

    renderFinancialHealth();

    renderTopCategories();

    updateNotifications();

}


/* =========================================================
   25. DASHBOARD STATS
   ========================================================= */

function renderDashboardStats() {

    const currentMonth =
        getCurrentMonthTransactions();

    const totals =
        calculateTotals(currentMonth);


    setText(
        totalIncomeElement,
        formatMoney(totals.income, false)
    );

    setText(
        totalExpensesElement,
        formatMoney(totals.expenses, false)
    );

    setText(
        totalBalanceElement,
        formatMoney(totals.balance, false)
    );


    let savingsRate = 0;

    if (totals.income > 0) {

        savingsRate =
            (totals.balance / totals.income) * 100;

    }


    savingsRate =
        Math.max(0, Math.min(100, savingsRate));


    setText(
        savingsPercentageElement,
        `${Math.round(savingsRate)}%`
    );


    updateStatChanges();

}


/* =========================================================
   26. STAT CHANGE
   ========================================================= */

function updateStatChanges() {

    const now =
        new Date();

    const previousMonth =
        new Date(
            now.getFullYear(),
            now.getMonth() - 1,
            1
        );


    const previousTransactions =
        transactions.filter(
            (transaction) => {

                const date =
                    parseDate(transaction.date);

                return (
                    date.getMonth() ===
                        previousMonth.getMonth() &&
                    date.getFullYear() ===
                        previousMonth.getFullYear()
                );

            }
        );


    const current =
        calculateTotals(
            getCurrentMonthTransactions()
        );

    const previous =
        calculateTotals(
            previousTransactions
        );


    updatePercentageElement(
        balanceChange,
        current.balance,
        previous.balance
    );


    updatePercentageElement(
        incomeChange,
        current.income,
        previous.income
    );


    updatePercentageElement(
        expenseChange,
        current.expenses,
        previous.expenses
    );


    if (savingsChange) {

        if (current.income === 0) {

            savingsChange.innerHTML =
                `<i class="fa-solid fa-minus"></i>
                 No income`;

        } else if (
            current.balance >= current.income * 0.2
        ) {

            savingsChange.innerHTML =
                `<i class="fa-solid fa-check"></i>
                 Healthy`;

            savingsChange.className =
                "stat-change positive";

        } else {

            savingsChange.innerHTML =
                `<i class="fa-solid fa-triangle-exclamation"></i>
                 Needs attention`;

            savingsChange.className =
                "stat-change negative";

        }

    }

}


function updatePercentageElement(
    element,
    current,
    previous
) {

    if (!element) {
        return;
    }


    let percentage = 0;


    if (previous !== 0) {

        percentage =
            ((current - previous) /
                Math.abs(previous)) *
            100;

    } else if (current !== 0) {

        percentage = 100;

    }


    const rounded =
        Math.round(Math.abs(percentage));


    const isPositive =
        current >= previous;


    element.innerHTML =
        `<i class="fa-solid ${
            isPositive
                ? "fa-arrow-up"
                : "fa-arrow-down"
        }"></i>
        ${rounded}%`;


    element.className =
        `stat-change ${
            isPositive
                ? "positive"
                : "negative"
        }`;

}


/* =========================================================
   27. FORMAT MONEY
   ========================================================= */

function formatMoney(
    amount,
    includeCurrency = true
) {

    const numericAmount =
        Number(amount) || 0;


    const formatted =
        Math.abs(numericAmount).toLocaleString(
            "en-IN",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );


    if (!includeCurrency) {
        return formatted;
    }


    return `${currentCurrency}${formatted}`;

}


/* =========================================================
   28. RECENT TRANSACTIONS
   ========================================================= */

function renderRecentTransactions() {

    if (!recentTransactionsBody) {
        return;
    }


    const recent =
        [...transactions]
            .sort(
                (a, b) =>
                    parseDate(b.date) -
                    parseDate(a.date)
            )
            .slice(0, 6);


    recentTransactionsBody.innerHTML = "";


    if (recent.length === 0) {

        recentEmptyState.classList.add("show");

        return;

    }


    recentEmptyState.classList.remove("show");


    recent.forEach((transaction) => {

        recentTransactionsBody.appendChild(
            createTransactionRow(
                transaction,
                false
            )
        );

    });

}


/* =========================================================
   29. CREATE TRANSACTION ROW
   ========================================================= */

function createTransactionRow(
    transaction,
    fullRow = true
) {

    const row =
        document.createElement("tr");


    const categoryInfo =
        CATEGORY_DATA[
            transaction.category
        ] || CATEGORY_DATA.Other;


    const iconBackground =
        hexToRgba(
            categoryInfo.color,
            0.12
        );


    const amountClass =
        transaction.type === "income"
            ? "amount-income"
            : "amount-expense";


    const amountSign =
        transaction.type === "income"
            ? "+"
            : "-";


    const typeBadge =
        transaction.type === "income"
            ? `<span class="type-badge income">Income</span>`
            : `<span class="type-badge expense">Expense</span>`;


    const actionHTML =
        `
        <div class="action-buttons">

            <button
                class="action-btn"
                title="Edit"
                onclick="editTransaction('${escapeAttribute(transaction.id)}')"
            >
                <i class="fa-solid fa-pen"></i>
            </button>

            <button
                class="action-btn delete"
                title="Delete"
                onclick="openDeleteModal('${escapeAttribute(transaction.id)}')"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        </div>
        `;


    const nameHTML =
        `
        <div class="transaction-name">

            <div
                class="transaction-icon"
                style="
                    background:${iconBackground};
                    color:${categoryInfo.color};
                "
            >
                <i class="fa-solid ${categoryInfo.icon}"></i>
            </div>

            <div class="transaction-name-text">

                <strong>
                    ${escapeHTML(transaction.title)}
                </strong>

                ${
                    transaction.note
                        ? `<span>${escapeHTML(
                              transaction.note
                          )}</span>`
                        : `<span>${
                              transaction.paymentMethod ||
                              "Transaction"
                          }</span>`
                }

            </div>

        </div>
        `;


    if (fullRow) {

        row.innerHTML = `
            <td>
                ${nameHTML}
            </td>

            <td>
                <span class="category-badge">
                    ${escapeHTML(transaction.category)}
                </span>
            </td>

            <td>
                ${formatDate(transaction.date)}
            </td>

            <td>
                ${escapeHTML(
                    transaction.paymentMethod ||
                    "Other"
                )}
            </td>

            <td>
                ${typeBadge}
            </td>

            <td class="${amountClass}">
                ${amountSign}${formatMoney(
                    transaction.amount
                )}
            </td>

            <td>
                ${actionHTML}
            </td>
        `;

    } else {

        row.innerHTML = `
            <td>
                ${nameHTML}
            </td>

            <td>
                <span class="category-badge">
                    ${escapeHTML(transaction.category)}
                </span>
            </td>

            <td>
                ${formatDate(transaction.date)}
            </td>

            <td>
                ${escapeHTML(
                    transaction.paymentMethod ||
                    "Other"
                )}
            </td>

            <td class="${amountClass}">
                ${amountSign}${formatMoney(
                    transaction.amount
                )}
            </td>

            <td>
                ${actionHTML}
            </td>
        `;

    }


    return row;

}


/* =========================================================
   30. TRANSACTION TABLE
   ========================================================= */

function renderTransactionsTable() {

    if (!transactionsTableBody) {
        return;
    }


    let filtered =
        [...transactions];


    const search =
        transactionSearch
            ? transactionSearch.value
                .trim()
                .toLowerCase()
            : "";


    const type =
        typeFilter
            ? typeFilter.value
            : "all";


    const category =
        categoryFilter
            ? categoryFilter.value
            : "all";


    const sort =
        sortFilter
            ? sortFilter.value
            : "newest";


    if (search) {

        filtered =
            filtered.filter(
                (transaction) => {

                    const searchable =
                        [
                            transaction.title,
                            transaction.category,
                            transaction.note,
                            transaction.paymentMethod
                        ]
                            .join(" ")
                            .toLowerCase();


                    return searchable.includes(search);

                }
            );

    }


    if (type !== "all") {

        filtered =
            filtered.filter(
                (transaction) =>
                    transaction.type === type
            );

    }


    if (category !== "all") {

        filtered =
            filtered.filter(
                (transaction) =>
                    transaction.category === category
            );

    }


    switch (sort) {

        case "oldest":

            filtered.sort(
                (a, b) =>
                    parseDate(a.date) -
                    parseDate(b.date)
            );

            break;


        case "highest":

            filtered.sort(
                (a, b) =>
                    Number(b.amount) -
                    Number(a.amount)
            );

            break;


        case "lowest":

            filtered.sort(
                (a, b) =>
                    Number(a.amount) -
                    Number(b.amount)
            );

            break;


        default:

            filtered.sort(
                (a, b) =>
                    parseDate(b.date) -
                    parseDate(a.date)
            );

            break;

    }


    transactionsTableBody.innerHTML = "";


    if (transactionCount) {

        transactionCount.textContent =
            `${filtered.length} ${
                filtered.length === 1
                    ? "transaction"
                    : "transactions"
            }`;

    }


    if (filtered.length === 0) {

        transactionsEmptyState.classList.add(
            "show"
        );

        return;

    }


    transactionsEmptyState.classList.remove(
        "show"
    );


    filtered.forEach((transaction) => {

        transactionsTableBody.appendChild(
            createTransactionRow(
                transaction,
                true
            )
        );

    });

}


/* =========================================================
   31. FILTER CLEAR
   ========================================================= */

function clearFilters() {

    if (transactionSearch) {
        transactionSearch.value = "";
    }

    if (typeFilter) {
        typeFilter.value = "all";
    }

    if (categoryFilter) {
        categoryFilter.value = "all";
    }

    if (sortFilter) {
        sortFilter.value = "newest";
    }

    renderTransactionsTable();

}


/* =========================================================
   32. CHARTS
   ========================================================= */

function renderCharts() {

    renderSpendingChart();

    renderCategoryChart();

    renderIncomeExpenseChart();

}


/* =========================================================
   33. SPENDING CHART
   ========================================================= */

function renderSpendingChart() {

    const canvas =
        $("#spendingChart");


    if (!canvas ||
        typeof Chart === "undefined") {

        return;

    }


    const days =
        Number(
            spendingPeriod
                ? spendingPeriod.value
                : 30
        );


    const labels = [];
    const incomeData = [];
    const expenseData = [];


    const today =
        new Date();


    for (
        let i = days - 1;
        i >= 0;
        i--
    ) {

        const date =
            new Date(today);

        date.setHours(0, 0, 0, 0);

        date.setDate(
            today.getDate() - i
        );


        const key =
            date.toISOString()
                .split("T")[0];


        labels.push(
            days > 31
                ? date.toLocaleDateString(
                      "en-IN",
                      {
                          month: "short"
                      }
                  )
                : date.toLocaleDateString(
                      "en-IN",
                      {
                          day: "numeric",
                          month: "short"
                      }
                  )
        );


        const dayTransactions =
            transactions.filter(
                (transaction) =>
                    transaction.date === key
            );


        let income = 0;
        let expense = 0;


        dayTransactions.forEach(
            (transaction) => {

                if (
                    transaction.type ===
                    "income"
                ) {
                    income +=
                        Number(
                            transaction.amount
                        ) || 0;
                } else {
                    expense +=
                        Number(
                            transaction.amount
                        ) || 0;
                }

            }
        );


        incomeData.push(income);
        expenseData.push(expense);

    }


    const context =
        canvas.getContext("2d");


    const gradientIncome =
        context.createLinearGradient(
            0,
            0,
            0,
            280
        );

    gradientIncome.addColorStop(
        0,
        "rgba(22,163,74,0.28)"
    );

    gradientIncome.addColorStop(
        1,
        "rgba(22,163,74,0.01)"
    );


    const gradientExpense =
        context.createLinearGradient(
            0,
            0,
            0,
            280
        );

    gradientExpense.addColorStop(
        0,
        "rgba(220,38,38,0.25)"
    );

    gradientExpense.addColorStop(
        1,
        "rgba(220,38,38,0.01)"
    );


    if (spendingChart) {
        spendingChart.destroy();
    }


    spendingChart =
        new Chart(
            context,
            {
                type: "line",

                data: {
                    labels,

                    datasets: [

                        {
                            label: "Income",

                            data: incomeData,

                            borderColor:
                                "#16a34a",

                            backgroundColor:
                                gradientIncome,

                            fill: true,

                            tension: 0.4,

                            borderWidth: 2,

                            pointRadius:
                                days <= 14
                                    ? 3
                                    : 0,

                            pointHoverRadius: 5
                        },

                        {
                            label: "Expenses",

                            data: expenseData,

                            borderColor:
                                "#dc2626",

                            backgroundColor:
                                gradientExpense,

                            fill: true,

                            tension: 0.4,

                            borderWidth: 2,

                            pointRadius:
                                days <= 14
                                    ? 3
                                    : 0,

                            pointHoverRadius: 5
                        }

                    ]
                },

                options: getChartOptions(
                    true
                )

            }
        );

}


/* =========================================================
   34. CATEGORY CHART
   ========================================================= */

function renderCategoryChart() {

    const canvas =
        $("#categoryChart");


    if (!canvas ||
        typeof Chart === "undefined") {

        return;

    }


    const expenseTransactions =
        transactions.filter(
            (transaction) =>
                transaction.type ===
                "expense"
        );


    const categoryTotals = {};


    expenseTransactions.forEach(
        (transaction) => {

            const category =
                transaction.category;

            categoryTotals[category] =
                (
                    categoryTotals[category] ||
                    0
                ) +
                (
                    Number(
                        transaction.amount
                    ) || 0
                );

        }
    );


    let entries =
        Object.entries(
            categoryTotals
        )
            .sort(
                (a, b) =>
                    b[1] - a[1]
            );


    const topEntries =
        entries.slice(0, 6);


    if (
        entries.length > 6
    ) {

        const otherAmount =
            entries
                .slice(6)
                .reduce(
                    (sum, item) =>
                        sum + item[1],
                    0
                );

        topEntries.push([
            "Other",
            otherAmount
        ]);

    }


    const labels =
        topEntries.map(
            (item) => item[0]
        );

    const values =
        topEntries.map(
            (item) => item[1]
        );


    const colors =
        labels.map(
            (category) =>
                (
                    CATEGORY_DATA[
                        category
                    ] ||
                    CATEGORY_DATA.Other
                ).color
        );


    const total =
        values.reduce(
            (sum, value) =>
                sum + value,
            0
        );


    setText(
        categoryTotal,
        formatMoney(total)
    );


    if (categoryLegend) {

        categoryLegend.innerHTML = "";

        topEntries.forEach(
            ([category, amount]) => {

                const item =
                    document.createElement(
                        "div"
                    );

                item.className =
                    "legend-item";

                const color =
                    (
                        CATEGORY_DATA[
                            category
                        ] ||
                        CATEGORY_DATA.Other
                    ).color;


                item.innerHTML = `
                    <span
                        class="legend-dot"
                        style="background:${color}"
                    ></span>

                    <span>
                        ${escapeHTML(category)}
                    </span>

                    <strong class="legend-value">
                        ${formatMoney(amount)}
                    </strong>
                `;

                categoryLegend.appendChild(
                    item
                );

            }
        );

    }


    const context =
        canvas.getContext("2d");


    if (categoryChart) {
        categoryChart.destroy();
    }


    if (values.length === 0) {

        categoryChart =
            new Chart(
                context,
                {
                    type: "doughnut",

                    data: {
                        labels: [
                            "No expenses"
                        ],

                        datasets: [
                            {
                                data: [1],

                                backgroundColor: [
                                    "#cbd5e1"
                                ],

                                borderWidth: 0
                            }
                        ]
                    },

                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: "75%",

                        plugins: {
                            legend: {
                                display: false
                            },

                            tooltip: {
                                enabled: false
                            }
                        }
                    }
                }
            );

        return;

    }


    categoryChart =
        new Chart(
            context,
            {
                type: "doughnut",

                data: {

                    labels,

                    datasets: [

                        {
                            data: values,

                            backgroundColor:
                                colors,

                            borderWidth: 3,

                            borderColor:
                                getComputedStyle(
                                    document.body
                                )
                                    .getPropertyValue(
                                        "--bg-secondary"
                                    ),

                            hoverOffset: 5
                        }

                    ]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio:
                        false,

                    cutout: "73%",

                    plugins: {

                        legend: {
                            display: false
                        },

                        tooltip: {

                            callbacks: {

                                label:
                                    function (
                                        context
                                    ) {

                                        return (
                                            ` ${formatMoney(
                                                context.raw
                                            )}`
                                        );

                                    }

                            }

                        }

                    }

                }

            }
        );

}


/* =========================================================
   35. INCOME EXPENSE CHART
   ========================================================= */

function renderIncomeExpenseChart() {

    const canvas =
        $("#incomeExpenseChart");


    if (!canvas ||
        typeof Chart === "undefined") {

        return;

    }


    const months =
        Number(
            analyticsPeriod
                ? analyticsPeriod.value
                : 12
        );


    const labels = [];
    const incomeData = [];
    const expenseData = [];


    const today =
        new Date();


    for (
        let i = months - 1;
        i >= 0;
        i--
    ) {

        const date =
            new Date(
                today.getFullYear(),
                today.getMonth() - i,
                1
            );


        const year =
            date.getFullYear();

        const month =
            date.getMonth();


        labels.push(
            date.toLocaleDateString(
                "en-IN",
                {
                    month: "short"
                }
            )
        );


        let income = 0;
        let expenses = 0;


        transactions.forEach(
            (transaction) => {

                const transactionDate =
                    parseDate(
                        transaction.date
                    );


                if (
                    transactionDate.getFullYear() ===
                        year &&
                    transactionDate.getMonth() ===
                        month
                ) {

                    if (
                        transaction.type ===
                        "income"
                    ) {

                        income +=
                            Number(
                                transaction.amount
                            ) || 0;

                    } else {

                        expenses +=
                            Number(
                                transaction.amount
                            ) || 0;

                    }

                }

            }
        );


        incomeData.push(income);
        expenseData.push(expenses);

    }


    const context =
        canvas.getContext("2d");


    if (incomeExpenseChart) {
        incomeExpenseChart.destroy();
    }


    incomeExpenseChart =
        new Chart(
            context,
            {
                type: "bar",

                data: {

                    labels,

                    datasets: [

                        {
                            label: "Income",

                            data: incomeData,

                            backgroundColor:
                                "#2563eb",

                            borderRadius: 6,

                            barPercentage: 0.65
                        },

                        {
                            label: "Expenses",

                            data: expenseData,

                            backgroundColor:
                                "#dc2626",

                            borderRadius: 6,

                            barPercentage: 0.65
                        }

                    ]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio:
                        false,

                    interaction: {
                        mode: "index",
                        intersect: false
                    },

                    plugins: {

                        legend: {

                            labels: {

                                color:
                                    getTextColor(),

                                font: {
                                    size: 10
                                },

                                usePointStyle:
                                    true,

                                pointStyle:
                                    "circle"
                            }

                        }

                    },

                    scales: {

                        x: {

                            grid: {
                                display: false
                            },

                            ticks: {
                                color:
                                    getMutedTextColor(),
                                font: {
                                    size: 9
                                }
                            }

                        },

                        y: {

                            beginAtZero: true,

                            grid: {
                                color:
                                    getGridColor()
                            },

                            ticks: {

                                color:
                                    getMutedTextColor(),

                                font: {
                                    size: 9
                                },

                                callback:
                                    function (
                                        value
                                    ) {

                                        return (
                                            currentCurrency +
                                            Number(
                                                value
                                            ).toLocaleString(
                                                "en-IN"
                                            )
                                        );

                                    }

                            }

                        }

                    }

                }

            }
        );

}


/* =========================================================
   36. CHART OPTIONS
   ========================================================= */

function getChartOptions(
    showLegend = false
) {

    return {

        responsive: true,

        maintainAspectRatio:
            false,

        interaction: {
            intersect: false,
            mode: "index"
        },

        plugins: {

            legend: {

                display: showLegend,

                labels: {

                    color:
                        getTextColor(),

                    font: {
                        size: 10
                    },

                    usePointStyle:
                        true,

                    pointStyle:
                        "circle"
                }

            },

            tooltip: {

                backgroundColor:
                    document.body.classList.contains(
                        "dark-mode"
                    )
                        ? "#111827"
                        : "#ffffff",

                titleColor:
                    getTextColor(),

                bodyColor:
                    getTextColor(),

                borderColor:
                    getGridColor(),

                borderWidth: 1,

                callbacks: {

                    label:
                        function (
                            context
                        ) {

                            return (
                                ` ${context.dataset.label}: ${formatMoney(
                                    context.raw
                                )}`
                            );

                        }

                }

            }

        },

        scales: {

            x: {

                grid: {
                    display: false
                },

                ticks: {

                    color:
                        getMutedTextColor(),

                    font: {
                        size: 8
                    },

                    maxTicksLimit: 8
                }

            },

            y: {

                beginAtZero: true,

                grid: {

                    color:
                        getGridColor()
                },

                ticks: {

                    color:
                        getMutedTextColor(),

                    font: {
                        size: 8
                    },

                    callback:
                        function (
                            value
                        ) {

                            return (
                                currentCurrency +
                                Number(
                                    value
                                ).toLocaleString(
                                    "en-IN"
                                )
                            );

                        }

                }

            }

        }

    };

}


/* =========================================================
   37. CHART COLORS
   ========================================================= */

function getTextColor() {

    return document.body.classList.contains(
        "dark-mode"
    )
        ? "#f8fafc"
        : "#111827";

}


function getMutedTextColor() {

    return document.body.classList.contains(
        "dark-mode"
    )
        ? "#718096"
        : "#94a3b8";

}


function getGridColor() {

    return document.body.classList.contains(
        "dark-mode"
    )
        ? "rgba(148,163,184,0.08)"
        : "rgba(148,163,184,0.18)";

}


/* =========================================================
   38. BUDGET
   ========================================================= */

function openBudgetModal() {

    if (!budgetModal) {
        return;
    }


    if (budgetAmount) {
        budgetAmount.value =
            monthlyBudget || "";
    }


    updateCurrencyDisplays();

    showModal(budgetModal);

}


function handleBudgetSubmit(event) {

    event.preventDefault();


    const value =
        Number(
            budgetAmount.value
        );


    if (
        !Number.isFinite(value) ||
        value <= 0
    ) {

        showToast(
            "Please enter a valid budget.",
            "error"
        );

        return;

    }


    monthlyBudget = value;

    saveBudget();

    closeAllModals();

    renderBudget();

    showToast(
        "Monthly budget updated.",
        "success"
    );

}


function renderBudget() {

    const current =
        getCurrentMonthTransactions();


    const expenseTotal =
        current
            .filter(
                (transaction) =>
                    transaction.type ===
                    "expense"
            )
            .reduce(
                (sum, transaction) =>
                    sum +
                    (
                        Number(
                            transaction.amount
                        ) || 0
                    ),
                0
            );


    const remaining =
        monthlyBudget - expenseTotal;


    const percentage =
        monthlyBudget > 0
            ? (expenseTotal /
                monthlyBudget) *
              100
            : 0;


    setText(
        monthlyBudgetElement,
        formatMoney(
            monthlyBudget,
            false
        )
    );


    setText(
        budgetSpentElement,
        formatMoney(
            expenseTotal,
            false
        )
    );


    setText(
        budgetRemainingElement,
        formatMoney(
            Math.max(remaining, 0),
            false
        )
    );


    setText(
        budgetPercentageElement,
        `${Math.round(
            Math.min(percentage, 999)
        )}%`
    );


    if (budgetProgressFill) {

        budgetProgressFill.style.width =
            `${Math.min(
                percentage,
                100
            )}%`;


        budgetProgressFill.classList.toggle(
            "danger",
            percentage >= 100
        );

    }


    if (budgetProgressText) {

        if (monthlyBudget <= 0) {

            budgetProgressText.textContent =
                "Set a budget to start tracking.";

        } else if (percentage >= 100) {

            budgetProgressText.textContent =
                `You have exceeded your budget by ${formatMoney(
                    expenseTotal - monthlyBudget
                )}.`;

        } else {

            budgetProgressText.textContent =
                `${formatMoney(
                    remaining
                )} remaining from your monthly budget.`;

        }

    }


    renderCategoryBudgets();

}


function renderCategoryBudgets() {

    if (!categoryBudgetList) {
        return;
    }


    const expenseTransactions =
        getCurrentMonthTransactions()
            .filter(
                (transaction) =>
                    transaction.type ===
                    "expense"
            );


    const categoryTotals = {};


    expenseTransactions.forEach(
        (transaction) => {

            categoryTotals[
                transaction.category
            ] =
                (
                    categoryTotals[
                        transaction.category
                    ] || 0
                ) +
                (
                    Number(
                        transaction.amount
                    ) || 0
                );

        }
    );


    const entries =
        Object.entries(
            categoryTotals
        )
            .sort(
                (a, b) =>
                    b[1] - a[1]
            );


    categoryBudgetList.innerHTML = "";


    if (entries.length === 0) {

        categoryBudgetList.innerHTML = `
            <div class="empty-state show">

                <div class="empty-icon">
                    <i class="fa-solid fa-bullseye"></i>
                </div>

                <h3>No category spending yet</h3>

                <p>
                    Add expenses to see category progress.
                </p>

            </div>
        `;

        return;

    }


    entries.forEach(
        ([category, amount]) => {

            const percentage =
                monthlyBudget > 0
                    ? Math.min(
                          (amount /
                              monthlyBudget) *
                              100,
                          100
                      )
                    : 0;


            const categoryInfo =
                CATEGORY_DATA[
                    category
                ] ||
                CATEGORY_DATA.Other;


            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "category-budget-item";


            item.innerHTML = `

                <div class="category-budget-header">

                    <span>
                        <i
                            class="fa-solid ${categoryInfo.icon}"
                            style="color:${categoryInfo.color}"
                        ></i>

                        ${escapeHTML(category)}
                    </span>

                    <strong>
                        ${formatMoney(amount)}
                    </strong>

                </div>

                <div class="category-budget-progress">

                    <div
                        class="category-budget-fill"
                        style="
                            width:${percentage}%;
                            background:${categoryInfo.color};
                        "
                    ></div>

                </div>

            `;


            categoryBudgetList.appendChild(
                item
            );

        }
    );

}


/* =========================================================
   39. FINANCIAL HEALTH
   ========================================================= */

function renderFinancialHealth() {

    const current =
        getCurrentMonthTransactions();


    const totals =
        calculateTotals(current);


    let savingsRate = 0;
    let expenseRatio = 0;


    if (totals.income > 0) {

        savingsRate =
            Math.max(
                0,
                (
                    totals.balance /
                    totals.income
                ) *
                    100
            );


        expenseRatio =
            (
                totals.expenses /
                totals.income
            ) *
                100;

    }


    let score = 0;


    if (totals.income > 0) {

        score +=
            Math.min(
                40,
                Math.max(
                    0,
                    savingsRate
                ) *
                    0.8
            );


        score +=
            Math.min(
                30,
                Math.max(
                    0,
                    30 -
                        Math.max(
                            0,
                            expenseRatio -
                                50
                        ) *
                            0.5
                )
            );

    }


    if (monthlyBudget > 0) {

        const budgetUsed =
            (
                totals.expenses /
                monthlyBudget
            ) *
                100;


        if (budgetUsed <= 70) {

            score += 20;

        } else if (
            budgetUsed <= 90
        ) {

            score += 12;

        } else {

            score += 5;

        }

    }


    if (transactions.length > 0) {
        score += 10;
    }


    score =
        Math.round(
            Math.max(
                0,
                Math.min(
                    100,
                    score
                )
            )
        );


    setText(
        healthScore,
        score
    );


    setText(
        healthSavings,
        `${Math.round(
            savingsRate
        )}%`
    );


    setText(
        healthExpenseRatio,
        `${Math.round(
            expenseRatio
        )}%`
    );


    setText(
        healthTransactions,
        transactions.length
    );


    let status =
        "Needs Attention";

    let message =
        "Review your spending and start building better savings habits.";


    if (transactions.length === 0) {

        status =
            "Add transactions";

        message =
            "Start tracking your finances to see your score.";

    } else if (score >= 80) {

        status =
            "Excellent";

        message =
            "You're doing a great job managing your money.";

    } else if (score >= 60) {

        status =
            "Good";

        message =
            "Your finances are in a healthy range. Keep improving.";

    } else if (score >= 40) {

        status =
            "Fair";

        message =
            "There is room to improve your savings and spending.";

    }


    setText(
        healthStatus,
        status
    );

    setText(
        healthMessage,
        message
    );


    updateHealthCircle(score);

}


function updateHealthCircle(score) {

    const circle =
        document.querySelector(
            ".score-circle"
        );


    if (!circle) {
        return;
    }


    const degrees =
        score * 3.6;


    circle.style.background =
        `conic-gradient(
            var(--primary-blue) 0deg,
            var(--gold) ${degrees}deg,
            var(--bg-tertiary) ${degrees}deg
        )`;

}


/* =========================================================
   40. TOP CATEGORIES
   ========================================================= */

function renderTopCategories() {

    if (!topCategories) {
        return;
    }


    const categoryTotals =
        getCategoryTotals();


    const entries =
        Object.entries(
            categoryTotals
        )
            .sort(
                (a, b) =>
                    b[1] - a[1]
            )
            .slice(0, 8);


    topCategories.innerHTML = "";


    if (entries.length === 0) {

        topCategories.innerHTML = `
            <div class="empty-state show">

                <div class="empty-icon">
                    <i class="fa-solid fa-chart-pie"></i>
                </div>

                <h3>No expense data yet</h3>

                <p>
                    Add some expenses to view your spending categories.
                </p>

            </div>
        `;

        return;

    }


    const maximum =
        entries[0][1];


    entries.forEach(
        ([category, amount]) => {

            const info =
                CATEGORY_DATA[
                    category
                ] ||
                CATEGORY_DATA.Other;


            const percentage =
                maximum > 0
                    ? (
                          amount /
                          maximum
                      ) *
                      100
                    : 0;


            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "top-category";


            item.innerHTML = `

                <div class="top-category-header">

                    <div class="top-category-name">

                        <span
                            class="legend-dot"
                            style="
                                background:${info.color};
                            "
                        ></span>

                        ${escapeHTML(category)}

                    </div>

                    <span class="top-category-amount">
                        ${formatMoney(amount)}
                    </span>

                </div>

                <div class="category-progress">

                    <div
                        class="category-progress-fill"
                        style="
                            width:${percentage}%;
                            background:${info.color};
                        "
                    ></div>

                </div>

            `;


            topCategories.appendChild(
                item
            );

        }
    );

}


/* =========================================================
   41. GET CATEGORY TOTALS
   ========================================================= */

function getCategoryTotals() {

    const totals = {};


    transactions
        .filter(
            (transaction) =>
                transaction.type ===
                "expense"
        )
        .forEach(
            (transaction) => {

                const category =
                    transaction.category;


                totals[category] =
                    (
                        totals[category] ||
                        0
                    ) +
                    (
                        Number(
                            transaction.amount
                        ) || 0
                    );

            }
        );


    return totals;

}


/* =========================================================
   42. CATEGORIES PAGE
   ========================================================= */

function renderCategories() {

    if (!categoriesGrid) {
        return;
    }


    const categoryTotals =
        getCategoryTotals();


    const categoryCounts = {};


    transactions.forEach(
        (transaction) => {

            if (
                transaction.type !==
                "expense"
            ) {
                return;
            }


            categoryCounts[
                transaction.category
            ] =
                (
                    categoryCounts[
                        transaction.category
                    ] || 0
                ) + 1;

        }
    );


    categoriesGrid.innerHTML = "";


    Object.entries(
        CATEGORY_DATA
    ).forEach(
        ([category, info]) => {

            const amount =
                categoryTotals[
                    category
                ] || 0;


            const count =
                categoryCounts[
                    category
                ] || 0;


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "category-card-item";


            card.innerHTML = `

                <div
                    class="category-card-icon"
                    style="
                        color:${info.color};
                        background:${hexToRgba(
                            info.color,
                            0.11
                        )};
                    "
                >
                    <i class="fa-solid ${info.icon}"></i>
                </div>

                <h3>
                    ${escapeHTML(category)}
                </h3>

                <p>
                    ${count}
                    ${
                        count === 1
                            ? "transaction"
                            : "transactions"
                    }
                </p>

                <div
                    class="category-card-amount"
                    style="color:${info.color}"
                >
                    ${formatMoney(amount)}
                </div>

                <span class="category-card-count">
                    Total expenses
                </span>

            `;


            categoriesGrid.appendChild(
                card
            );

        }
    );

}


/* =========================================================
   43. GLOBAL SEARCH
   ========================================================= */

function openGlobalSearch() {

    if (!searchOverlay) {
        return;
    }


    searchOverlay.classList.add("show");


    setTimeout(() => {

        if (globalSearchInput) {
            globalSearchInput.focus();
        }

    }, 150);

}


function closeGlobalSearch() {

    if (!searchOverlay) {
        return;
    }

    searchOverlay.classList.remove(
        "show"
    );

}


function handleGlobalSearch() {

    const value =
        globalSearchInput.value.trim();


    if (!value) {
        return;
    }


    navigateTo("transactions");


    if (transactionSearch) {
        transactionSearch.value = value;
    }


    renderTransactionsTable();

}


/* =========================================================
   44. NOTIFICATIONS
   ========================================================= */

function updateNotifications() {

    if (!notificationList) {
        return;
    }


    const notifications = [];


    const current =
        getCurrentMonthTransactions();


    const totals =
        calculateTotals(current);


    if (
        monthlyBudget > 0 &&
        totals.expenses >=
            monthlyBudget
    ) {

        notifications.push({
            icon:
                "fa-triangle-exclamation",
            title:
                "Budget exceeded",
            message:
                "Your monthly expenses have exceeded your budget.",
            type:
                "warning"
        });

    } else if (
        monthlyBudget > 0 &&
        totals.expenses >=
            monthlyBudget * 0.8
    ) {

        notifications.push({
            icon:
                "fa-bell",
            title:
                "Budget alert",
            message:
                "You've used more than 80% of your budget.",
            type:
                "warning"
        });

    }


    if (
        totals.income > 0 &&
        totals.balance >
            totals.income * 0.2
    ) {

        notifications.push({
            icon:
                "fa-piggy-bank",
            title:
                "Great savings",
            message:
                "Your current savings rate looks healthy.",
            type:
                "success"
        });

    }


    if (transactions.length === 0) {

        notifications.push({
            icon:
                "fa-wallet",
            title:
                "Welcome!",
            message:
                "Add your first transaction to start tracking.",
            type:
                "info"
        });

    }


    notificationList.innerHTML = "";


    if (notifications.length === 0) {

        notificationList.innerHTML = `
            <div class="notification-empty">

                <div>
                    <i class="fa-regular fa-bell-slash"></i>
                </div>

                <p>No new notifications</p>

            </div>
        `;

    } else {

        notifications.forEach(
            (notification) => {

                const item =
                    document.createElement(
                        "div"
                    );


                item.style.cssText = `
                    display:flex;
                    gap:10px;
                    padding:13px 15px;
                    border-bottom:1px solid var(--border-color);
                `;


                item.innerHTML = `

                    <div
                        style="
                            width:32px;
                            height:32px;
                            min-width:32px;
                            display:flex;
                            align-items:center;
                            justify-content:center;
                            border-radius:9px;
                            background:var(--bg-tertiary);
                            color:${
                                notification.type ===
                                "warning"
                                    ? "var(--gold-dark)"
                                    : notification.type ===
                                      "success"
                                    ? "var(--success)"
                                    : "var(--primary-blue)"
                            };
                        "
                    >
                        <i class="fa-solid ${
                            notification.icon
                        }"></i>
                    </div>

                    <div>

                        <strong
                            style="
                                display:block;
                                font-size:10px;
                                margin-bottom:3px;
                            "
                        >
                            ${escapeHTML(
                                notification.title
                            )}
                        </strong>

                        <span
                            style="
                                color:var(--text-muted);
                                font-size:9px;
                                line-height:1.5;
                            "
                        >
                            ${escapeHTML(
                                notification.message
                            )}
                        </span>

                    </div>

                `;


                notificationList.appendChild(
                    item
                );

            }
        );

    }


    const count =
        notifications.length;


    if (notificationCount) {

        notificationCount.textContent =
            `${count} ${
                count === 1
                    ? "new"
                    : "new"
            }`;

    }


    if (notificationDot) {

        notificationDot.style.display =
            count > 0
                ? "block"
                : "none";

    }

}


function toggleNotificationPanel() {

    if (!notificationPanel) {
        return;
    }


    notificationPanel.classList.toggle(
        "show"
    );

}


/* =========================================================
   45. MODALS
   ========================================================= */

function showModal(modal) {

    if (!modal) {
        return;
    }


    if (modalOverlay) {
        modalOverlay.classList.add("show");
    }


    modal.classList.add("show");


    document.body.style.overflow =
        "hidden";

}


function closeAllModals() {

    [
        transactionModal,
        budgetModal,
        deleteModal
    ].forEach(
        (modal) => {

            if (modal) {
                modal.classList.remove(
                    "show"
                );
            }

        }
    );


    if (modalOverlay) {
        modalOverlay.classList.remove(
            "show"
        );
    }


    document.body.style.overflow =
        "";


    editingTransactionId = null;

    deletingTransactionId = null;

}


/* =========================================================
   46. MOBILE SIDEBAR
   ========================================================= */

function openMobileSidebar() {

    if (sidebar) {
        sidebar.classList.add(
            "mobile-open"
        );
    }

    if (sidebarOverlay) {
        sidebarOverlay.classList.add(
            "show"
        );
    }

}


function closeMobileSidebar() {

    if (sidebar) {
        sidebar.classList.remove(
            "mobile-open"
        );
    }

    if (sidebarOverlay) {
        sidebarOverlay.classList.remove(
            "show"
        );
    }

}


/* =========================================================
   47. CSV EXPORT
   ========================================================= */

function exportCSV() {

    if (transactions.length === 0) {

        showToast(
            "There are no transactions to export.",
            "warning"
        );

        return;

    }


    const headers = [
        "Name",
        "Type",
        "Category",
        "Amount",
        "Date",
        "Payment Method",
        "Note"
    ];


    const rows =
        transactions.map(
            (transaction) => [

                transaction.title,

                transaction.type,

                transaction.category,

                transaction.amount,

                transaction.date,

                transaction.paymentMethod ||
                    "",

                transaction.note ||
                    ""

            ]
        );


    const csv =
        [
            headers,
            ...rows
        ]
            .map(
                (row) =>
                    row
                        .map(
                            (value) =>
                                `"${String(
                                    value
                                )
                                    .replace(
                                        /"/g,
                                        '""'
                                    )}"`
                        )
                        .join(",")
            )
            .join("\n");


    downloadFile(
        csv,
        "smart-expense-transactions.csv",
        "text/csv;charset=utf-8;"
    );


    showToast(
        "Transactions exported successfully.",
        "success"
    );

}


/* =========================================================
   48. JSON EXPORT
   ========================================================= */

function exportJSON() {

    const data = {

        application:
            "Smart Expense Tracker",

        exportedAt:
            new Date().toISOString(),

        currency:
            currentCurrency,

        monthlyBudget:
            monthlyBudget,

        transactions:
            transactions

    };


    const json =
        JSON.stringify(
            data,
            null,
            2
        );


    downloadFile(
        json,
        "smart-expense-backup.json",
        "application/json"
    );


    showToast(
        "Backup exported successfully.",
        "success"
    );

}


/* =========================================================
   49. DOWNLOAD FILE
   ========================================================= */

function downloadFile(
    content,
    filename,
    type
) {

    const blob =
        new Blob(
            [content],
            {
                type
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const anchor =
        document.createElement(
            "a"
        );


    anchor.href = url;
    anchor.download = filename;

    document.body.appendChild(
        anchor
    );

    anchor.click();

    anchor.remove();

    setTimeout(
        () =>
            URL.revokeObjectURL(url),
        1000
    );

}


/* =========================================================
   50. CLEAR ALL DATA
   ========================================================= */

function clearAllData() {

    if (
        transactions.length === 0 &&
        monthlyBudget === 0
    ) {

        showToast(
            "There is no data to clear.",
            "warning"
        );

        return;

    }


    const confirmed =
        window.confirm(
            "Are you sure you want to delete ALL transactions and reset your budget? This cannot be undone."
        );


    if (!confirmed) {
        return;
    }


    transactions = [];

    monthlyBudget = 0;


    localStorage.removeItem(
        STORAGE_KEYS.transactions
    );

    localStorage.removeItem(
        STORAGE_KEYS.budget
    );


    renderEverything();


    showToast(
        "All financial data has been cleared.",
        "success"
    );

}


/* =========================================================
   51. TOAST
   ========================================================= */

function showToast(
    message,
    type = "info"
) {

    if (!toastContainer) {
        return;
    }


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        `toast ${type}`;


    let icon =
        "fa-circle-info";


    if (type === "success") {
        icon =
            "fa-circle-check";
    }

    if (type === "error") {
        icon =
            "fa-circle-xmark";
    }

    if (type === "warning") {
        icon =
            "fa-triangle-exclamation";
    }


    toast.innerHTML = `

        <div class="toast-icon">

            <i class="fa-solid ${icon}"></i>

        </div>

        <span class="toast-message">
            ${escapeHTML(message)}
        </span>

        <button class="toast-close">
            <i class="fa-solid fa-xmark"></i>
        </button>

    `;


    toastContainer.appendChild(
        toast
    );


    const closeButton =
        toast.querySelector(
            ".toast-close"
        );


    if (closeButton) {

        closeButton.addEventListener(
            "click",
            () =>
                removeToast(toast)
        );

    }


    setTimeout(
        () =>
            removeToast(toast),
        4000
    );

}


function removeToast(toast) {

    if (!toast ||
        toast.classList.contains(
            "removing"
        )) {

        return;

    }


    toast.classList.add(
        "removing"
    );


    setTimeout(
        () => {

            if (toast.parentNode) {
                toast.remove();
            }

        },
        300
    );

}


/* =========================================================
   52. KEYBOARD CONTROLS
   ========================================================= */

function handleKeyboard(event) {

    /* Escape */

    if (event.key === "Escape") {

        closeAllModals();

        closeGlobalSearch();

        if (notificationPanel) {
            notificationPanel.classList.remove(
                "show"
            );
        }

        closeMobileSidebar();

    }


    /* Ctrl/Cmd + K */

    if (
        (event.ctrlKey ||
            event.metaKey) &&
        event.key.toLowerCase() === "k"
    ) {

        event.preventDefault();

        openGlobalSearch();

    }


    /* Ctrl/Cmd + N */

    if (
        (event.ctrlKey ||
            event.metaKey) &&
        event.key.toLowerCase() === "n"
    ) {

        event.preventDefault();

        openTransactionModal();

    }

}


/* =========================================================
   53. ESCAPE HTML
   ========================================================= */

function escapeHTML(value) {

    if (
        value === null ||
        value === undefined
    ) {
        return "";
    }


    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================================
   54. ESCAPE ATTRIBUTE
   ========================================================= */

function escapeAttribute(value) {

    return String(value)
        .replace(
            /\\/g,
            "\\\\"
        )
        .replace(
            /'/g,
            "\\'"
        );

}


/* =========================================================
   55. HEX TO RGBA
   ========================================================= */

function hexToRgba(
    hex,
    alpha
) {

    let cleanHex =
        String(hex)
            .replace("#", "");


    if (
        cleanHex.length === 3
    ) {

        cleanHex =
            cleanHex
                .split("")
                .map(
                    (char) =>
                        char + char
                )
                .join("");

    }


    const number =
        parseInt(
            cleanHex,
            16
        );


    if (
        Number.isNaN(number)
    ) {

        return `rgba(100,116,139,${alpha})`;

    }


    const r =
        (number >> 16) & 255;

    const g =
        (number >> 8) & 255;

    const b =
        number & 255;


    return `rgba(${r},${g},${b},${alpha})`;

}


/* =========================================================
   56. SET TEXT
   ========================================================= */

function setText(
    element,
    value
) {

    if (element) {
        element.textContent = value;
    }

}


/* =========================================================
   57. CLOSE OUTSIDE PANELS
   ========================================================= */

document.addEventListener(
    "click",
    (event) => {

        if (
            notificationPanel &&
            notificationPanel.classList.contains(
                "show"
            ) &&
            notificationBtn &&
            !notificationPanel.contains(
                event.target
            ) &&
            !notificationBtn.contains(
                event.target
            )
        ) {

            notificationPanel.classList.remove(
                "show"
            );

        }

    }
);


/* =========================================================
   58. HANDLE HASH NAVIGATION
   ========================================================= */

window.addEventListener(
    "hashchange",
    restoreHashNavigation
);


/* =========================================================
   59. INITIAL HASH
   ========================================================= */

setTimeout(
    restoreHashNavigation,
    50
);


/* =========================================================
   60. GLOBAL FUNCTIONS
   ========================================================= */

window.editTransaction =
    editTransaction;

window.openDeleteModal =
    openDeleteModal;

window.navigateTo =
    navigateTo;


/* =========================================================
   END OF SCRIPT
   ========================================================= */