"use strict";
function getCurrentMonth() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    return `${year}-${month}`;
}
let budgets = [];
const navLinks = document.querySelectorAll("[data-nav-link]");
const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector("#menu-toggle");
const sidebarOverlay = document.querySelector("#sidebar-overlay");
const addExpenseBtn = document.querySelector("#add-expense-btn");
const expenseModal = document.querySelector("#expense-modal");
const closeExpenseModalBtn = document.querySelector("#close-expense-modal");
const cancelExpenseBtn = document.querySelector("#cancel-expense");
const expenseForm = document.querySelector("#expense-form");
const descriptionInput = document.querySelector("#expense-description");
const descriptionError = document.querySelector("#description-error");
const amountInput = document.querySelector("#expense-amount");
const amountError = document.querySelector("#amount-error");
const categoryInput = document.querySelector("#expense-category");
const categoryError = document.querySelector("#category-error");
const dateInput = document.querySelector("#expense-date");
const dateError = document.querySelector("#date-error");
const viewExpenseModal = document.querySelector("#view-expense-modal");
const expenseDetails = document.querySelector("#expense-details");
const closeViewModal = document.querySelector("#close-view-modal");
const closeViewModalBtn = document.querySelector("#close-view-modal-btn");
const periodFilter = document.querySelector("#period-filter");
const periodDropdown = document.querySelector("#period-dropdown");
const periodDropdownBtn = document.querySelector("#period-dropdown-btn");
const periodDropdownLabel = document.querySelector("#period-dropdown-label");
const periodDropdownOptions = document.querySelector("#period-dropdown-options");
const periodOptionButtons = document.querySelectorAll("[data-period]");
const transactionsList = document.querySelector("#transactions-list");
const transactionSearch = document.querySelector("#transaction-search");
const totalExpenses = document.querySelector("#total-expenses");
const transactionsCount = document.querySelector("#transactions-count");
const monthlyExpenses = document.querySelector("#monthly-expenses");
const averageExpenses = document.querySelector("#average-expenses");
const categoryDropdown = document.querySelector("#category-dropdown");
const categoryDropdownBtn = document.querySelector("#category-dropdown-btn");
const categoryDropdownLabel = document.querySelector("#category-dropdown-label");
const categoryDropdownOptions = document.querySelector("#category-dropdown-options");
const categoryOptions = document.querySelectorAll("[data-category]");
const datePicker = document.querySelector("#date-picker");
const datePickerBtn = document.querySelector("#date-picker-btn");
const datePickerLabel = document.querySelector("#date-picker-label");
const datePickerCalendar = document.querySelector("#date-picker-calendar");
const calendarMonthYear = document.querySelector("#calendar-month-year");
const calendarDays = document.querySelector("#calendar-days");
const calendarPrevBtn = document.querySelector("#calendar-prev");
const calendarNextBtn = document.querySelector("#calendar-next");
const today = new Date();
const expenseOverviewChart = document.querySelector("#expense-overview-chart");
const expenseOverviewEmpty = document.querySelector("#expense-overview-empty");
const categoryBreakdownChart = document.querySelector("#category-breakdown-chart");
const categoryBreakdownEmpty = document.querySelector("#category-breakdown-empty");
// Budget Category Dropdown
const budgetCategoryDropdown = document.querySelector("#budget-category-dropdown");
const budgetCategoryTrigger = document.querySelector("#budget-category-trigger");
const budgetCategorySelected = document.querySelector("#budget-category-selected");
const budgetCategoryMenu = document.querySelector("#budget-category-menu");
const budgetCategoryInput = document.querySelector("#budget-category");
// Budget Form
const budgetForm = document.querySelector("#budget-form");
const budgetAmountInput = document.querySelector("#budget-amount");
const budgetsList = document.querySelector("#budgets-list");
const budgetsEmpty = document.querySelector("#budgets-empty");
const totalBudget = document.querySelector("#total-budget");
const budgetTotalSpent = document.querySelector("#budget-total-spent");
const remainingBudget = document.querySelector("#remaining-budget");
// Settings
const currencySelect = document.querySelector("#currency-select");
const currencyDropdown = document.querySelector("#currency-dropdown");
const currencyDropdownBtn = document.querySelector("#currency-dropdown-btn");
const currencyDropdownLabel = document.querySelector("#currency-dropdown-label");
const currencyDropdownOptions = document.querySelector("#currency-dropdown-options");
const currencyOptionButtons = document.querySelectorAll("[data-currency]");
// Dark Mode
const themeToggle = document.getElementById("theme-toggle");
const themeToggleDesktop = document.getElementById("theme-toggle-desktop");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
}
function updateThemeSwitches(isDark) {
    const switches = [themeToggle, themeToggleDesktop];
    switches.forEach((toggle) => {
        if (!toggle)
            return;
        toggle.setAttribute("aria-checked", String(isDark));
        const knob = toggle.querySelector("span:last-child");
        knob?.classList.toggle("translate-x-6", isDark);
        knob?.classList.toggle("translate-x-0", !isDark);
    });
}
function toggleTheme() {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeSwitches(isDark);
}
themeToggle?.addEventListener("click", toggleTheme);
themeToggleDesktop?.addEventListener("click", toggleTheme);
// Set the correct switch position on page load
updateThemeSwitches(document.documentElement.classList.contains("dark"));
// Export Data
const exportDataBtn = document.querySelector("#export-data-btn");
// Import Data
const importDataBtn = document.querySelector("#import-data-btn");
const importDataInput = document.querySelector("#import-data-input");
// Clear Data
const clearDataBtn = document.querySelector("#clear-data-btn");
// Load saved currency
const savedCurrency = localStorage.getItem("currency");
const supportedCurrencies = ["USD", "EGP", "EUR", "GBP"];
// Load saved budgets
const savedBudgets = localStorage.getItem("budgets");
// Categories
const supportedCategories = [
    "Food",
    "Transportation",
    "Shopping",
    "Entertainment",
    "Bills",
    "Other",
];
// Verify the date
function isValidDate(date) {
    if (typeof date !== "string") {
        return false;
    }
    const match = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) {
        return false;
    }
    const [, year, month, day] = match;
    const parsedDate = new Date(Number(year), Number(month) - 1, Number(day));
    return (parsedDate.getFullYear() === Number(year) &&
        parsedDate.getMonth() === Number(month) - 1 &&
        parsedDate.getDate() === Number(day));
}
// Verify inputs
function isValidExpense(expense) {
    return (expense !== null &&
        typeof expense === "object" &&
        !Array.isArray(expense) &&
        "id" in expense &&
        typeof expense.id === "string" &&
        expense.id.trim() !== "" &&
        "description" in expense &&
        typeof expense.description === "string" &&
        expense.description.trim() !== "" &&
        "amount" in expense &&
        typeof expense.amount === "number" &&
        Number.isFinite(expense.amount) &&
        expense.amount > 0 &&
        "category" in expense &&
        typeof expense.category === "string" &&
        expense.category.trim() !== "" &&
        "date" in expense &&
        isValidDate(expense.date));
}
function isValidBackupData(data) {
    return (data !== null &&
        typeof data === "object" &&
        !Array.isArray(data) &&
        "expenses" in data &&
        Array.isArray(data.expenses) &&
        "budgets" in data &&
        Array.isArray(data.budgets) &&
        "currency" in data &&
        typeof data.currency === "string");
}
// Verify budget inputs
function isValidBudget(budget) {
    return (budget !== null &&
        typeof budget === "object" &&
        !Array.isArray(budget) &&
        "id" in budget &&
        typeof budget.id === "string" &&
        budget.id.trim() !== "" &&
        "category" in budget &&
        typeof budget.category === "string" &&
        budget.category.trim() !== "" &&
        "amount" in budget &&
        typeof budget.amount === "number" &&
        Number.isFinite(budget.amount) &&
        budget.amount > 0);
}
// Current Currency
let currentCurrency = supportedCurrencies.includes(savedCurrency ?? "")
    ? savedCurrency
    : "USD";
if (currencySelect) {
    currencySelect.value = currentCurrency;
}
if (savedBudgets !== null) {
    try {
        const parsedBudgets = JSON.parse(savedBudgets);
        if (Array.isArray(parsedBudgets) &&
            parsedBudgets.every((budget) => isValidBudget(budget) &&
                supportedCategories.includes(budget.category)) &&
            new Set(parsedBudgets.map((budget) => budget.id)).size ===
                parsedBudgets.length &&
            new Set(parsedBudgets.map((budget) => budget.category)).size ===
                parsedBudgets.length) {
            budgets = parsedBudgets;
        }
        else {
            localStorage.removeItem("budgets");
        }
    }
    catch (error) {
        console.error("Failed to parse saved budgets:", error);
        localStorage.removeItem("budgets");
    }
}
// Export data File
if (exportDataBtn) {
    exportDataBtn.addEventListener("click", () => {
        const backupDate = {
            expenses,
            budgets,
            currency: currentCurrency,
            exportedAt: new Date().toISOString(),
        };
        const jsonData = JSON.stringify(backupDate, null, 2);
        const blob = new Blob([jsonData], {
            type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `expense-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);
    });
}
// Import Data File
if (importDataBtn && importDataInput) {
    importDataBtn.addEventListener("click", () => {
        importDataInput.click();
    });
}
// Read Selected File
if (importDataInput) {
    importDataInput.addEventListener("change", async () => {
        const file = importDataInput.files?.[0];
        if (!file)
            return;
        try {
            const fileContent = await file.text();
            const backupData = JSON.parse(fileContent);
            // Validate Backup Format
            if (!isValidBackupData(backupData)) {
                throw new Error("Invalid backup format.");
            }
            // Validate Required Arrays
            if (!Array.isArray(backupData.expenses) ||
                !Array.isArray(backupData.budgets)) {
                throw new Error("Invalid backup data.");
            }
            // Validate Currency
            if (!supportedCurrencies.includes(backupData.currency)) {
                throw new Error("Unsupported currency.");
            }
            // Validate Expenses
            if (!backupData.expenses.every(isValidExpense)) {
                throw new Error("Invalid expense data.");
            }
            // Validate Expense Categories
            if (!backupData.expenses.every((expense) => supportedCategories.includes(expense.category))) {
                throw new Error("Unsupported expense category.");
            }
            // Validate Budgets
            if (!backupData.budgets.every(isValidBudget)) {
                throw new Error("Invalid budget data.");
            }
            // Validate Budget Categories
            if (!backupData.budgets.every((budget) => supportedCategories.includes(budget.category))) {
                throw new Error("Unsupported budget category.");
            }
            // Validate Unique Expense IDs
            const importedExpenses = backupData.expenses;
            if (new Set(importedExpenses.map((expense) => expense.id)).size !==
                importedExpenses.length) {
                throw new Error("Duplicate expense IDs.");
            }
            // Validate Unique Budget IDs and Categories
            const importedBudgets = backupData.budgets;
            if (new Set(importedBudgets.map((budget) => budget.id)).size !==
                importedBudgets.length ||
                new Set(importedBudgets.map((budget) => budget.category)).size !==
                    importedBudgets.length) {
                throw new Error("Duplicate budget IDs or categories.");
            }
            // Confirm Import
            const confirmImport = confirm("Importing this backup will replace your current expenses and budgets. Are you sure?");
            if (!confirmImport)
                return;
            // Save Previous Data
            const previousExpenses = localStorage.getItem("expenses");
            const previousBudgets = localStorage.getItem("budgets");
            const previousCurrency = localStorage.getItem("currency");
            // Save Imported Data
            try {
                localStorage.setItem("expenses", JSON.stringify(backupData.expenses));
                localStorage.setItem("budgets", JSON.stringify(backupData.budgets));
                localStorage.setItem("currency", backupData.currency);
            }
            catch (error) {
                // Rollback Previous Data
                if (previousExpenses === null) {
                    localStorage.removeItem("expenses");
                }
                else {
                    localStorage.setItem("expenses", previousExpenses);
                }
                if (previousBudgets === null) {
                    localStorage.removeItem("budgets");
                }
                else {
                    localStorage.setItem("budgets", previousBudgets);
                }
                if (previousCurrency === null) {
                    localStorage.removeItem("currency");
                }
                else {
                    localStorage.setItem("currency", previousCurrency);
                }
                throw error;
            }
            // Update Application Data
            expenses = backupData.expenses;
            budgets = backupData.budgets;
            currentCurrency = backupData.currency;
            if (currencySelect) {
                currencySelect.value = currentCurrency;
            }
            // Update UI
            updateCurrencyDropdown();
            renderExpenses();
            updateStatistics();
            updateReports();
            renderBudgets();
            updateBudgetStatistics();
            //reset editing state
            editingExpenseId = null;
            editingBudgetId = null;
            //reset forms
            expenseForm?.reset();
            budgetForm?.reset();
            //reset custom dropdowns
            setSelectedCategory("");
            setSelectedBudgetCategory("");
            // Success Message
            alert("Backup imported successfully!");
        }
        catch (error) {
            console.error("Import failed:", error);
            alert(error instanceof Error ? error.message : "Failed to import backup.");
        }
        finally {
            // Reset File Input
            importDataInput.value = "";
        }
    });
}
// Clear Data
if (clearDataBtn) {
    clearDataBtn.addEventListener("click", () => {
        const confirmClear = confirm("Are you sure you want to delete all expenses and budgets? This action cannot be undone.");
        if (!confirmClear)
            return;
        const previousExpenses = localStorage.getItem("expenses");
        const previousBudgets = localStorage.getItem("budgets");
        try {
            localStorage.removeItem("expenses");
            localStorage.removeItem("budgets");
        }
        catch (error) {
            try {
                if (previousExpenses === null) {
                    localStorage.removeItem("expenses");
                }
                else {
                    localStorage.setItem("expenses", previousExpenses);
                }
                if (previousBudgets === null) {
                    localStorage.removeItem("budgets");
                }
                else {
                    localStorage.setItem("budgets", previousBudgets);
                }
            }
            catch (rollbackError) {
                console.error("Rollback failed:", rollbackError);
            }
            console.error("Failed to clear saved data:", error);
            alert("Failed to clear Data.");
            return;
        }
        expenses = [];
        budgets = [];
        editingExpenseId = null;
        editingBudgetId = null;
        expenseForm?.reset();
        budgetForm?.reset();
        setSelectedCategory("");
        setSelectedBudgetCategory("");
        renderExpenses();
        updateStatistics();
        updateReports();
        renderBudgets();
        updateBudgetStatistics();
        alert("All Expenses and Budgets have been cleared Successfully");
    });
}
// Format Currency
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currentCurrency,
    }).format(amount);
}
// Currency Dropdown
function updateCurrencyDropdown() {
    const selectedOption = [...currencyOptionButtons].find((option) => {
        return option.dataset.currency === currentCurrency;
    });
    if (!selectedOption)
        return;
    if (currencyDropdownLabel) {
        currencyDropdownLabel.textContent =
            selectedOption.textContent?.trim() ?? "";
    }
    currencyOptionButtons.forEach((option) => {
        const isSelected = option === selectedOption;
        option.classList.toggle("bg-blue-100", isSelected);
        option.classList.toggle("dark:bg-blue-900", isSelected);
        option.classList.toggle("font-semibold", isSelected);
        option.classList.toggle("text-blue-700", isSelected);
        option.classList.toggle("dark:text-blue-300", isSelected);
        option.classList.toggle("text-slate-700", !isSelected);
        option.classList.toggle("dark:text-slate-300", !isSelected);
        option.setAttribute("aria-selected", String(isSelected));
    });
}
// Close Currency Dropdown
function closeCurrencyDropdown() {
    if (currencyDropdownOptions) {
        currencyDropdownOptions.classList.add("hidden");
    }
    if (currencyDropdownBtn) {
        currencyDropdownBtn.setAttribute("aria-expanded", "false");
    }
}
// Calendar
let calendarYear = today.getFullYear();
let calendarMonth = today.getMonth();
let editingExpenseId = null;
let editingBudgetId = null;
// Form Validation Messages
function showFieldError(errorElement, message) {
    if (!errorElement)
        return;
    errorElement.textContent = message;
    errorElement.classList.remove("hidden");
}
function clearFieldError(errorElement) {
    if (!errorElement)
        return;
    errorElement.textContent = "";
    errorElement.classList.add("hidden");
}
function clearFormErrors() {
    clearFieldError(descriptionError);
    clearFieldError(amountError);
    clearFieldError(categoryError);
    clearFieldError(dateError);
}
// Change Currency
if (currencySelect) {
    currencySelect.addEventListener("change", () => {
        const selectedCurrency = currencySelect.value;
        if (!supportedCurrencies.includes(selectedCurrency))
            return;
        currentCurrency = selectedCurrency;
        localStorage.setItem("currency", currentCurrency);
        updateCurrencyDropdown();
        renderExpenses();
        updateStatistics();
        updateReports();
        renderBudgets();
        updateBudgetStatistics();
    });
}
// Clear Description Error
if (descriptionInput) {
    descriptionInput.addEventListener("input", () => {
        clearFieldError(descriptionError);
    });
}
// Clear Amount Error
if (amountInput) {
    amountInput.addEventListener("input", () => {
        clearFieldError(amountError);
    });
}
// Save Budgets
function saveBudgets(budgetsToSave) {
    try {
        localStorage.setItem("budgets", JSON.stringify(budgetsToSave));
        return true;
    }
    catch (error) {
        console.error("Failed to save budgets:", error);
        alert("Failed to save budgets. Your changes were not saved.");
        return false;
    }
}
// Add or Update a Budget
if (budgetForm &&
    budgetCategoryInput &&
    budgetAmountInput &&
    budgetCategoryTrigger) {
    budgetForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const category = budgetCategoryInput.value;
        const amount = Number(budgetAmountInput.value);
        if (category === "") {
            alert("Please select a category.");
            budgetCategoryTrigger.focus();
            return;
        }
        if (budgetAmountInput.value.trim() === "" ||
            !Number.isFinite(amount) ||
            amount <= 0) {
            alert("Please enter a valid budget amount.");
            budgetAmountInput.focus();
            return;
        }
        let updatedBudgets;
        if (editingBudgetId) {
            const duplicateCategory = budgets.some((budget) => {
                return budget.category === category && budget.id !== editingBudgetId;
            });
            if (duplicateCategory) {
                alert("A budget already exists for this category.");
                budgetCategoryTrigger.focus();
                return;
            }
            updatedBudgets = budgets.map((budget) => {
                if (budget.id === editingBudgetId) {
                    return {
                        ...budget,
                        category,
                        amount,
                    };
                }
                return budget;
            });
        }
        else {
            const existingBudget = budgets.find((budget) => {
                return budget.category === category;
            });
            if (existingBudget) {
                updatedBudgets = budgets.map((budget) => {
                    if (budget.category === category) {
                        return {
                            ...budget,
                            amount,
                        };
                    }
                    return budget;
                });
            }
            else {
                const newBudget = {
                    id: crypto.randomUUID(),
                    category,
                    amount,
                };
                updatedBudgets = [...budgets, newBudget];
            }
        }
        const saved = saveBudgets(updatedBudgets);
        if (!saved)
            return;
        budgets = updatedBudgets;
        editingBudgetId = null;
        renderBudgets();
        updateBudgetStatistics();
        resetBudgetForm();
    });
}
// Render Calendar
function renderCalendar() {
    if (!calendarMonthYear ||
        !calendarDays ||
        !dateInput ||
        !datePickerLabel ||
        !datePickerCalendar ||
        !datePickerBtn) {
        return;
    }
    const firstDay = new Date(calendarYear, calendarMonth, 1);
    const lastDay = new Date(calendarYear, calendarMonth + 1, 0);
    calendarMonthYear.textContent = firstDay.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });
    calendarDays.innerHTML = "";
    // Add empty cells before the first day of the month
    for (let i = 0; i < firstDay.getDay(); i++) {
        const emptyDay = document.createElement("div");
        calendarDays.appendChild(emptyDay);
    }
    // Create a button for each day
    for (let day = 1; day <= lastDay.getDate(); day++) {
        const dayButton = document.createElement("button");
        dayButton.type = "button";
        dayButton.textContent = String(day);
        const currentDate = new Date(calendarYear, calendarMonth, day);
        const selectedDate = dateInput.value
            ? new Date(`${dateInput.value}T12:00:00`)
            : null;
        const isSelected = selectedDate !== null &&
            selectedDate.getFullYear() === currentDate.getFullYear() &&
            selectedDate.getMonth() === currentDate.getMonth() &&
            selectedDate.getDate() === currentDate.getDate();
        dayButton.className =
            "flex h-9 w-full items-center justify-center rounded-lg text-sm transition";
        if (isSelected) {
            dayButton.classList.add("bg-blue-700", "font-semibold", "text-white");
        }
        else {
            dayButton.classList.add("text-slate-700", "hover:bg-blue-50", "hover:text-blue-700", "dark:text-slate-300", "dark:hover:bg-slate-700", "dark:hover:text-blue-300");
        }
        dayButton.addEventListener("click", () => {
            const selectedDate = new Date(calendarYear, calendarMonth, day);
            const year = selectedDate.getFullYear();
            const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
            const date = String(selectedDate.getDate()).padStart(2, "0");
            dateInput.value = `${year}-${month}-${date}`;
            datePickerLabel.textContent = selectedDate.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            });
            clearFieldError(dateError);
            calendarDays.querySelectorAll("button").forEach((button) => {
                button.classList.remove("bg-blue-700", "font-semibold", "text-white");
                button.classList.add("text-slate-700", "hover:bg-blue-50", "hover:text-blue-700", "dark:text-slate-300", "dark:hover:bg-slate-700", "dark:hover:text-blue-300");
            });
            dayButton.classList.remove("text-slate-700", "hover:bg-blue-50", "hover:text-blue-700", "dark:text-slate-300", "dark:hover:bg-slate-700", "dark:hover:text-blue-300");
            dayButton.classList.add("bg-blue-700", "font-semibold", "text-white");
            calendarYear = selectedDate.getFullYear();
            calendarMonth = selectedDate.getMonth();
            datePickerCalendar.classList.add("hidden");
            datePickerBtn.setAttribute("aria-expanded", "false");
        });
        calendarDays.appendChild(dayButton);
    }
}
function resetBudgetForm() {
    budgetForm?.reset();
    editingBudgetId = null;
    setSelectedBudgetCategory("");
}
// Render Budgets
function renderBudgets() {
    if (!budgetsList || !budgetsEmpty)
        return;
    budgetsList.innerHTML = "";
    if (budgets.length === 0) {
        budgetsEmpty.classList.remove("hidden");
        return;
    }
    budgetsEmpty.classList.add("hidden");
    const currentMonth = getCurrentMonth();
    budgets.forEach((budget) => {
        const spent = expenses
            .filter((expense) => {
            return (expense.category === budget.category &&
                expense.date.startsWith(currentMonth));
        })
            .reduce((total, expense) => total + expense.amount, 0);
        const remaining = budget.amount - spent;
        const percentage = (spent / budget.amount) * 100;
        const progressWidth = Math.min(percentage, 100);
        const budgetItem = document.createElement("div");
        budgetItem.className =
            "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800";
        budgetItem.innerHTML = `
      <div class="mb-4 flex items-center justify-between">
        <h3 class="font-semibold text-slate-800 dark:text-slate-100">
          ${budget.category}
        </h3>

        <span class="text-sm font-medium text-slate-600 dark:text-slate-300">
          ${formatCurrency(budget.amount)}
        </span>
      </div>

      <div class="mb-2 flex justify-between text-sm">
        <span class="text-slate-500 dark:text-slate-400">
          Spent: ${formatCurrency(spent)}
        </span>

        <span class="text-slate-500 dark:text-slate-400">
          ${percentage.toFixed(1)}%
        </span>
      </div>

      <div class="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
        <div
          class="h-full rounded-full bg-blue-600"
          style="width: ${progressWidth}%"
        ></div>
      </div>

      <div class="mt-3 text-sm ${remaining < 0
            ? "text-red-600 dark:text-red-400"
            : "text-green-600 dark:text-green-400"}">
        ${remaining < 0
            ? `Exceeded by: ${formatCurrency(Math.abs(remaining))}`
            : `Remaining: ${formatCurrency(remaining)}`}
      </div>

      <div class="mt-4 flex justify-end gap-2">
        <button
          type="button"
          class="edit-budget-btn rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100 dark:bg-blue-500/15 dark:text-blue-400 dark:hover:bg-blue-500/25"
        >
          Edit
        </button>

        <button
          type="button"
          class="delete-budget-btn rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 dark:bg-red-500/15 dark:text-red-400 dark:hover:bg-red-500/25"
        >
          Delete
        </button>
      </div>
    `;
        const editButton = budgetItem.querySelector(".edit-budget-btn");
        const deleteButton = budgetItem.querySelector(".delete-budget-btn");
        editButton?.setAttribute("data-budget-id", budget.id);
        deleteButton?.setAttribute("data-budget-id", budget.id);
        budgetsList.appendChild(budgetItem);
    });
}
if (budgetsList) {
    budgetsList.addEventListener("click", (event) => {
        const target = event.target;
        const editButton = target.closest(".edit-budget-btn");
        const deleteButton = target.closest(".delete-budget-btn");
        if (editButton) {
            const budgetId = editButton.getAttribute("data-budget-id");
            if (!budgetId)
                return;
            const budgetToEdit = budgets.find((budget) => {
                return budget.id === budgetId;
            });
            if (!budgetToEdit)
                return;
            editingBudgetId = budgetToEdit.id;
            setSelectedBudgetCategory(budgetToEdit.category);
            if (budgetAmountInput) {
                budgetAmountInput.value = String(budgetToEdit.amount);
            }
        }
        if (deleteButton) {
            const budgetId = deleteButton.getAttribute("data-budget-id");
            if (!budgetId)
                return;
            // Confirm deletion
            const confirmed = confirm("Are you sure you want to delete this budget?");
            if (!confirmed)
                return;
            const updatedBudgets = budgets.filter((budget) => {
                return budget.id !== budgetId;
            });
            const saved = saveBudgets(updatedBudgets);
            if (!saved)
                return;
            budgets = updatedBudgets;
            resetBudgetForm();
            renderBudgets();
            updateBudgetStatistics();
        }
    });
}
// Update date picker label
function updateDatePickerLabel() {
    if (!dateInput || !datePickerLabel)
        return;
    if (!dateInput.value) {
        datePickerLabel.textContent = "Select a date";
        return;
    }
    const selectedDate = new Date(`${dateInput.value}T12:00:00`);
    datePickerLabel.textContent = selectedDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    calendarYear = selectedDate.getFullYear();
    calendarMonth = selectedDate.getMonth();
}
// Previous month
if (calendarPrevBtn) {
    calendarPrevBtn.addEventListener("click", () => {
        calendarMonth--;
        if (calendarMonth < 0) {
            calendarMonth = 11;
            calendarYear--;
        }
        renderCalendar();
    });
}
// Next month
if (calendarNextBtn) {
    calendarNextBtn.addEventListener("click", () => {
        calendarMonth++;
        if (calendarMonth > 11) {
            calendarMonth = 0;
            calendarYear++;
        }
        renderCalendar();
    });
}
// Position the calendar where there is enough room on desktop and large screens.
function positionDatePickerCalendar() {
    if (!datePickerBtn || !datePickerCalendar)
        return;
    // Keep the existing placement on small screens.
    if (!window.matchMedia("(min-width: 640px)").matches) {
        datePickerCalendar.classList.add("bottom-full", "mb-2");
        datePickerCalendar.classList.remove("top-full", "mt-2");
        return;
    }
    // On desktop, choose the direction with more available space.
    const buttonRect = datePickerBtn.getBoundingClientRect();
    const calendarRect = datePickerCalendar.getBoundingClientRect();
    const gap = 8;
    const spaceBelow = window.innerHeight - buttonRect.bottom - gap;
    const spaceAbove = buttonRect.top - gap;
    const shouldOpenAbove = calendarRect.height > spaceBelow && spaceAbove > spaceBelow;
    datePickerCalendar.classList.toggle("bottom-full", shouldOpenAbove);
    datePickerCalendar.classList.toggle("mb-2", shouldOpenAbove);
    datePickerCalendar.classList.toggle("top-full", !shouldOpenAbove);
    datePickerCalendar.classList.toggle("mt-2", !shouldOpenAbove);
}
// Toggle date picker
if (datePickerBtn && datePickerCalendar && dateInput) {
    datePickerBtn.addEventListener("click", () => {
        const isHidden = datePickerCalendar.classList.contains("hidden");
        if (isHidden) {
            if (dateInput.value) {
                const selectedDate = new Date(`${dateInput.value}T12:00:00`);
                calendarYear = selectedDate.getFullYear();
                calendarMonth = selectedDate.getMonth();
            }
            renderCalendar();
            datePickerCalendar.classList.remove("hidden");
            positionDatePickerCalendar();
        }
        else {
            datePickerCalendar.classList.add("hidden");
        }
        datePickerBtn.setAttribute("aria-expanded", String(isHidden));
    });
}
// Reposition the calendar if the desktop viewport changes while it is open.
window.addEventListener("resize", () => {
    if (datePickerCalendar && !datePickerCalendar.classList.contains("hidden")) {
        positionDatePickerCalendar();
    }
});
// Close date picker
document.addEventListener("click", (event) => {
    if (!datePicker || !datePickerCalendar || !datePickerBtn)
        return;
    const target = event.target;
    if (!(target instanceof Node))
        return;
    const clickedInsideDatePicker = datePicker.contains(target);
    if (!clickedInsideDatePicker) {
        datePickerCalendar.classList.add("hidden");
        datePickerBtn.setAttribute("aria-expanded", "false");
    }
});
// Toggle category dropdown
if (categoryDropdownBtn && categoryDropdownOptions) {
    categoryDropdownBtn.addEventListener("click", () => {
        const isHidden = categoryDropdownOptions.classList.contains("hidden");
        categoryDropdownOptions.classList.toggle("hidden");
        categoryDropdownBtn.setAttribute("aria-expanded", String(isHidden));
    });
}
// Close category dropdown
document.addEventListener("click", (event) => {
    if (!categoryDropdown || !categoryDropdownOptions || !categoryDropdownBtn)
        return;
    const target = event.target;
    if (!(target instanceof Node))
        return;
    if (!categoryDropdown.contains(target)) {
        categoryDropdownOptions.classList.add("hidden");
        categoryDropdownBtn.setAttribute("aria-expanded", "false");
    }
});
// Select category
categoryOptions.forEach((option) => {
    if (!categoryInput ||
        !categoryDropdownLabel ||
        !categoryDropdownOptions ||
        !categoryDropdownBtn)
        return;
    option.addEventListener("click", () => {
        const selectedCategory = option.dataset.category;
        if (!selectedCategory)
            return;
        categoryInput.value = selectedCategory;
        categoryDropdownLabel.textContent = selectedCategory;
        categoryOptions.forEach((item) => {
            const isSelected = item === option;
            item.classList.toggle("bg-blue-100", isSelected);
            item.classList.toggle("hover:bg-blue-200", isSelected);
            item.classList.toggle("hover:bg-slate-100", !isSelected);
            item.classList.toggle("dark:bg-blue-900/60", isSelected);
            item.classList.toggle("dark:text-blue-300", isSelected);
            item.classList.toggle("dark:hover:bg-blue-900", isSelected);
            item.classList.toggle("dark:text-slate-100", !isSelected);
            item.classList.toggle("dark:hover:bg-slate-600", !isSelected);
            item.classList.toggle("font-semibold", isSelected);
            item.classList.toggle("text-blue-700", isSelected);
            item.classList.toggle("text-slate-700", !isSelected);
            item.setAttribute("aria-selected", String(isSelected));
        });
        clearFieldError(categoryError);
        categoryDropdownOptions.classList.add("hidden");
        categoryDropdownBtn.setAttribute("aria-expanded", "false");
    });
});
// Update selected category
function setSelectedCategory(category) {
    if (!categoryInput || !categoryDropdownLabel)
        return;
    categoryInput.value = category;
    categoryDropdownLabel.textContent = category || "Select a category";
    categoryOptions.forEach((option) => {
        const isSelected = option.dataset.category === category;
        option.classList.toggle("bg-blue-100", isSelected);
        option.classList.toggle("hover:bg-blue-200", isSelected);
        option.classList.toggle("hover:bg-slate-100", !isSelected);
        option.classList.toggle("dark:bg-blue-900/60", isSelected);
        option.classList.toggle("dark:text-blue-300", isSelected);
        option.classList.toggle("dark:hover:bg-blue-900", isSelected);
        option.classList.toggle("dark:text-slate-100", !isSelected);
        option.classList.toggle("dark:hover:bg-slate-600", !isSelected);
        option.classList.toggle("font-semibold", isSelected);
        option.classList.toggle("text-blue-700", isSelected);
        option.classList.toggle("text-slate-700", !isSelected);
        option.setAttribute("aria-selected", String(isSelected));
    });
}
// Toggle budget category dropdown
if (budgetCategoryTrigger && budgetCategoryMenu) {
    budgetCategoryTrigger.addEventListener("click", () => {
        const isHidden = budgetCategoryMenu.classList.contains("hidden");
        budgetCategoryMenu.classList.toggle("hidden");
        budgetCategoryTrigger.setAttribute("aria-expanded", String(isHidden));
    });
}
// Toggle currency dropdown
if (currencyDropdownBtn && currencyDropdownOptions) {
    currencyDropdownBtn.addEventListener("click", () => {
        const isHidden = currencyDropdownOptions.classList.contains("hidden");
        currencyDropdownOptions.classList.toggle("hidden");
        currencyDropdownBtn.setAttribute("aria-expanded", String(isHidden));
    });
}
// Select currency
if (currencySelect && currencyDropdownOptions && currencyDropdownBtn) {
    currencyOptionButtons.forEach((option) => {
        option.addEventListener("click", () => {
            const selectedCurrency = option.dataset.currency;
            if (!selectedCurrency || !supportedCurrencies.includes(selectedCurrency))
                return;
            currencySelect.value = selectedCurrency;
            currencySelect.dispatchEvent(new Event("change", { bubbles: true }));
            closeCurrencyDropdown();
        });
    });
}
// Close dropdown when clicking outside
document.addEventListener("click", (event) => {
    if (currencyDropdown &&
        event.target instanceof Node &&
        !currencyDropdown.contains(event.target)) {
        closeCurrencyDropdown();
    }
});
// Select budget category
if (budgetCategoryMenu) {
    budgetCategoryMenu.addEventListener("click", (event) => {
        if (!(event.target instanceof Element))
            return;
        const option = event.target.closest("[data-budget-category]");
        if (!option)
            return;
        const selectedCategory = option.dataset.budgetCategory;
        if (!selectedCategory)
            return;
        setSelectedBudgetCategory(selectedCategory);
    });
}
// Update selected budget category
function setSelectedBudgetCategory(category) {
    if (!budgetCategoryInput || !budgetCategorySelected || !budgetCategoryMenu)
        return;
    budgetCategoryInput.value = category;
    budgetCategorySelected.textContent = category || "Select Category";
    budgetCategorySelected.classList.toggle("text-slate-500", !category);
    budgetCategoryMenu
        .querySelectorAll("[data-budget-category]")
        .forEach((option) => {
        const isSelected = option.dataset.budgetCategory === category;
        option.classList.toggle("bg-blue-50", isSelected);
        option.classList.toggle("font-semibold", isSelected);
        option.classList.toggle("text-blue-600", isSelected);
        option.setAttribute("aria-selected", String(isSelected));
    });
    budgetCategoryMenu.classList.add("hidden");
    budgetCategoryTrigger?.setAttribute("aria-expanded", "false");
}
// Close dropdown when clicking outside
document.addEventListener("click", (event) => {
    if (budgetCategoryDropdown &&
        event.target instanceof Node &&
        !budgetCategoryDropdown.contains(event.target)) {
        if (budgetCategoryMenu) {
            budgetCategoryMenu.classList.add("hidden");
        }
        budgetCategoryTrigger?.setAttribute("aria-expanded", "false");
    }
});
// Load saved expenses
const savedExpenses = localStorage.getItem("expenses");
let expenses = [];
if (savedExpenses !== null) {
    try {
        const parsedExpenses = JSON.parse(savedExpenses);
        if (Array.isArray(parsedExpenses) && parsedExpenses.every(isValidExpense)) {
            expenses = parsedExpenses;
        }
        else {
            console.error("Saved expenses data is invalid.");
            localStorage.removeItem("expenses");
        }
    }
    catch (error) {
        console.error("Failed to parse saved expenses:", error);
        localStorage.removeItem("expenses");
    }
}
// Save expenses
function saveExpenses(expensesToSave) {
    try {
        localStorage.setItem("expenses", JSON.stringify(expensesToSave));
        return true;
    }
    catch (error) {
        console.error("Failed to save expenses:", error);
        alert("Failed to save expenses. Your changes were not saved.");
        return false;
    }
}
// Restore saved period
const savedPeriod = localStorage.getItem("period");
if (periodFilter &&
    savedPeriod &&
    [...periodFilter.options].some((option) => option.value === savedPeriod)) {
    periodFilter.value = savedPeriod;
}
// Filter expenses by selected period
function getFilteredExpenses() {
    if (!periodFilter)
        return [];
    const selectedPeriod = periodFilter.value;
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    if (selectedPeriod === "All-Time") {
        return expenses;
    }
    else if (selectedPeriod === "This-Month") {
        return expenses.filter((expense) => {
            const expenseDate = new Date(`${expense.date}T00:00:00`);
            return (expenseDate.getMonth() === currentMonth &&
                expenseDate.getFullYear() === currentYear);
        });
    }
    else if (selectedPeriod === "Last-30-Days") {
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);
        return expenses.filter((expense) => {
            const expenseDate = new Date(`${expense.date}T00:00:00`);
            return expenseDate >= thirtyDaysAgo && expenseDate <= today;
        });
    }
    return [];
}
// Update active sidebar link
function updateActiveLink() {
    const currentHash = window.location.hash || "#dashboard";
    navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === currentHash;
        link.classList.toggle("bg-slate-800", isActive);
        link.classList.toggle("dark:bg-slate-700", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        }
        else {
            link.removeAttribute("aria-current");
        }
    });
}
// Update active link on hash change
window.addEventListener("hashchange", updateActiveLink);
updateActiveLink();
// Open sidebar
function openSidebar() {
    if (!sidebar || !sidebarOverlay || !menuToggle)
        return;
    sidebar.classList.remove("hidden");
    sidebarOverlay.classList.remove("hidden");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
}
// Close sidebar
function closeSidebar() {
    if (!sidebar || !sidebarOverlay || !menuToggle)
        return;
    sidebar.classList.add("hidden");
    sidebarOverlay.classList.add("hidden");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}
// Toggle sidebar
if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        if (isOpen) {
            closeSidebar();
        }
        else {
            openSidebar();
        }
    });
}
// Close sidebar when clicking overlay
if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", closeSidebar);
}
// Close sidebar when clicking navigation links
navLinks.forEach((link) => {
    link.addEventListener("click", closeSidebar);
});
// Expense modal controls
// Open expense modal
function openExpenseModal() {
    if (!expenseModal)
        return;
    expenseModal.classList.remove("hidden");
    expenseModal.classList.add("flex");
}
// Close expense modal
function closeExpenseModal() {
    if (!expenseModal ||
        !datePickerCalendar ||
        !datePickerBtn ||
        !categoryDropdownOptions ||
        !categoryDropdownBtn)
        return;
    expenseModal.classList.add("hidden");
    expenseModal.classList.remove("flex");
    datePickerCalendar.classList.add("hidden");
    datePickerBtn.setAttribute("aria-expanded", "false");
    categoryDropdownOptions.classList.add("hidden");
    categoryDropdownBtn.setAttribute("aria-expanded", "false");
    clearFormErrors();
}
// Open modal when adding an expense
if (addExpenseBtn && expenseForm) {
    addExpenseBtn.addEventListener("click", () => {
        editingExpenseId = null;
        expenseForm.reset();
        clearFormErrors();
        setSelectedCategory("");
        updateDatePickerLabel();
        openExpenseModal();
    });
}
// Close modal button
if (closeExpenseModalBtn) {
    closeExpenseModalBtn.addEventListener("click", closeExpenseModal);
}
// Cancel expense
if (cancelExpenseBtn) {
    cancelExpenseBtn.addEventListener("click", closeExpenseModal);
}
// Close modal when clicking outside the content
if (expenseModal) {
    expenseModal.addEventListener("click", (event) => {
        if (event.target === expenseModal) {
            closeExpenseModal();
        }
    });
}
// Close view expense modal
function closeViewExpenseModal() {
    if (!viewExpenseModal)
        return;
    viewExpenseModal.classList.add("hidden");
    viewExpenseModal.classList.remove("flex");
}
// Close view modal
if (closeViewModal) {
    closeViewModal.addEventListener("click", closeViewExpenseModal);
}
// Close view modal button
if (closeViewModalBtn) {
    closeViewModalBtn.addEventListener("click", closeViewExpenseModal);
}
// Close view modal when clicking outside
if (viewExpenseModal) {
    viewExpenseModal.addEventListener("click", (event) => {
        if (event.target === viewExpenseModal) {
            closeViewExpenseModal();
        }
    });
}
// Close menus and modals with Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeSidebar();
        closeExpenseModal();
        closeViewExpenseModal();
        // closePeriodDropdown();
        datePickerCalendar?.classList.add("hidden");
        datePickerBtn?.setAttribute("aria-expanded", "false");
        budgetCategoryMenu?.classList.add("hidden");
        closeCurrencyDropdown();
        budgetCategoryTrigger?.setAttribute("aria-expanded", "false");
        categoryDropdownOptions?.classList.add("hidden");
        categoryDropdownBtn?.setAttribute("aria-expanded", "false");
    }
});
// Search transactions
function getSearchedExpenses() {
    if (!transactionSearch)
        return getFilteredExpenses();
    const searchTerm = transactionSearch.value.trim().toLowerCase();
    return getFilteredExpenses().filter((expense) => {
        return (expense.description.toLowerCase().includes(searchTerm) ||
            expense.category.toLowerCase().includes(searchTerm));
    });
}
// Format date
function formatDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}
// Render expenses in the table
function renderExpenses() {
    if (!transactionsList)
        return;
    transactionsList.innerHTML = "";
    const filteredExpenses = getSearchedExpenses();
    if (filteredExpenses.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");
        emptyCell.colSpan = 5;
        emptyCell.className =
            "border-t border-slate-200 px-4 py-12 text-center dark:border-slate-700";
        const emptyTitle = document.createElement("p");
        emptyTitle.className = "font-semibold text-slate-800 dark:text-slate-100";
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "mt-1 text-sm text-slate-500 dark:text-slate-400";
        if (expenses.length === 0) {
            emptyTitle.textContent = "No expenses yet";
            emptyMessage.textContent =
                "Start tracking your spending by adding your first expense.";
        }
        else {
            emptyTitle.textContent = "No matching expenses found";
            emptyMessage.textContent = "Try changing your search or filter.";
        }
        emptyCell.append(emptyTitle, emptyMessage);
        emptyRow.appendChild(emptyCell);
        transactionsList.appendChild(emptyRow);
        return;
    }
    filteredExpenses.forEach((expense) => {
        const row = document.createElement("tr");
        row.className =
            "transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/40";
        // Description
        const descriptionCell = document.createElement("td");
        descriptionCell.className =
            "whitespace-nowrap border-t border-slate-200 px-4 py-3 text-slate-700 dark:border-slate-700 dark:text-slate-100";
        descriptionCell.textContent = expense.description;
        // Category
        const categoryCell = document.createElement("td");
        categoryCell.className =
            "whitespace-nowrap border-t border-slate-200 px-4 py-3 text-slate-600 dark:border-slate-700 dark:text-slate-300";
        categoryCell.textContent = expense.category;
        // Date
        const dateCell = document.createElement("td");
        dateCell.className =
            "whitespace-nowrap border-t border-slate-200 px-4 py-3 text-slate-600 dark:border-slate-700 dark:text-slate-400";
        dateCell.textContent = formatDate(expense.date);
        // Amount
        const amountCell = document.createElement("td");
        amountCell.className =
            "whitespace-nowrap border-t border-slate-200 px-4 py-3 font-medium text-slate-900 dark:border-slate-700 dark:text-slate-100";
        amountCell.textContent = formatCurrency(expense.amount);
        // Action buttons container
        const actionsCell = document.createElement("td");
        actionsCell.className =
            "border-t border-slate-200 px-4 py-3 dark:border-slate-700";
        const btnsContainer = document.createElement("div");
        btnsContainer.className = "flex items-center gap-2";
        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className =
            "rounded-md bg-red-100 px-3 py-1 text-sm text-red-700 transition-colors hover:bg-red-200 dark:bg-red-500/15 dark:text-red-400 dark:hover:bg-red-500/25";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            const confirmDeletion = confirm("Are you sure?");
            if (!confirmDeletion)
                return;
            const updatedExpenses = expenses.filter((item) => item.id !== expense.id);
            const saved = saveExpenses(updatedExpenses);
            if (!saved) {
                return;
            }
            expenses = updatedExpenses;
            renderExpenses();
            updateStatistics();
            updateReports();
            renderBudgets();
            updateBudgetStatistics();
        });
        // Edit button
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className =
            "rounded-md bg-amber-100 px-3 py-1 text-sm text-amber-700 transition-colors hover:bg-amber-200 dark:bg-amber-500/15 dark:text-amber-400 dark:hover:bg-amber-500/25";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => {
            editingExpenseId = expense.id;
            clearFormErrors();
            if (!descriptionInput || !amountInput || !dateInput) {
                return;
            }
            descriptionInput.value = expense.description;
            amountInput.value = String(expense.amount);
            setSelectedCategory(expense.category);
            dateInput.value = expense.date;
            updateDatePickerLabel();
            openExpenseModal();
        });
        // View button
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className =
            "rounded-md bg-blue-100 px-3 py-1 text-sm text-blue-700 transition-colors hover:bg-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:hover:bg-blue-500/25";
        viewBtn.textContent = "View";
        viewBtn.addEventListener("click", () => {
            if (!expenseDetails || !viewExpenseModal)
                return;
            expenseDetails.replaceChildren();
            const details = [
                ["Description", expense.description],
                ["Amount", formatCurrency(expense.amount)],
                ["Category", expense.category],
                ["Date", expense.date],
            ];
            details.forEach(([label, value]) => {
                const paragraph = document.createElement("p");
                const strong = document.createElement("strong");
                paragraph.className = "text-slate-700 dark:text-slate-300";
                strong.className = "font-semibold text-slate-900 dark:text-slate-100";
                strong.textContent = `${label}: `;
                paragraph.append(strong, ` ${value} `);
                expenseDetails.append(paragraph);
            });
            viewExpenseModal.classList.remove("hidden");
            viewExpenseModal.classList.add("flex");
        });
        btnsContainer.append(editBtn, viewBtn, deleteBtn);
        actionsCell.appendChild(btnsContainer);
        row.append(descriptionCell, categoryCell, dateCell, amountCell, actionsCell);
        transactionsList.appendChild(row);
    });
}
// Search transactions
if (transactionSearch) {
    transactionSearch.addEventListener("input", () => {
        renderExpenses();
    });
}
// Update summary cards
function updateStatistics() {
    if (!totalExpenses ||
        !transactionsCount ||
        !averageExpenses ||
        !monthlyExpenses) {
        return;
    }
    const filteredExpenses = getFilteredExpenses();
    const total = filteredExpenses.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);
    totalExpenses.textContent = formatCurrency(total);
    const count = filteredExpenses.length;
    transactionsCount.textContent = `${count} `;
    const average = count > 0 ? total / count : 0;
    averageExpenses.textContent = formatCurrency(average);
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const monthlyTotal = expenses.reduce((sum, expense) => {
        const expenseDate = new Date(`${expense.date}T00:00:00`);
        if (expenseDate.getMonth() === currentMonth &&
            expenseDate.getFullYear() === currentYear) {
            return sum + expense.amount;
        }
        return sum;
    }, 0);
    monthlyExpenses.textContent = formatCurrency(monthlyTotal);
}
// Update budget statistics
function updateBudgetStatistics() {
    if (!totalBudget || !budgetTotalSpent || !remainingBudget) {
        return;
    }
    const currentMonth = getCurrentMonth();
    const total = budgets.reduce((sum, budget) => {
        return sum + budget.amount;
    }, 0);
    const spent = budgets.reduce((sum, budget) => {
        const categorySpent = expenses
            .filter((expense) => {
            return (expense.category === budget.category &&
                expense.date.startsWith(currentMonth));
        })
            .reduce((sum, expense) => sum + expense.amount, 0);
        return sum + categorySpent;
    }, 0);
    const remaining = total - spent;
    totalBudget.textContent = formatCurrency(total);
    budgetTotalSpent.textContent = formatCurrency(spent);
    remainingBudget.textContent = formatCurrency(remaining);
    remainingBudget.classList.toggle("text-red-600", remaining < 0);
    remainingBudget.classList.toggle("text-green-600", remaining >= 0);
    remainingBudget.classList.toggle("dark:text-red-400", remaining < 0);
    remainingBudget.classList.toggle("dark:text-green-400", remaining >= 0);
}
// Render the monthly expense overview
function renderExpenseOverview() {
    if (!expenseOverviewChart || !expenseOverviewEmpty)
        return;
    expenseOverviewChart.replaceChildren();
    const now = new Date();
    const months = [];
    // Get the current month and previous five months
    for (let offset = 5; offset >= 0; offset--) {
        const monthDate = new Date(now.getFullYear(), now.getMonth() - offset, 1);
        months.push({
            year: monthDate.getFullYear(),
            month: monthDate.getMonth(),
            label: monthDate.toLocaleDateString("en-US", {
                month: "short",
            }),
            total: 0,
        });
    }
    // Calculate expenses for each month
    expenses.forEach((expense) => {
        const [year, month] = expense.date.split("-").map(Number);
        const monthData = months.find((item) => {
            return item.year === year && item.month === month - 1;
        });
        if (monthData) {
            monthData.total += expense.amount;
        }
    });
    const maxTotal = Math.max(...months.map((month) => month.total), 0);
    expenseOverviewEmpty.classList.toggle("hidden", months.every((month) => month.total === 0));
    months.forEach((month) => {
        const column = document.createElement("div");
        column.className =
            "flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2";
        const amountLabel = document.createElement("span");
        amountLabel.className =
            "w-full text-center text-[10px] leading-tight text-slate-600 dark:text-slate-300 sm:text-xs";
        amountLabel.textContent = formatCurrency(month.total);
        const bar = document.createElement("div");
        bar.className = "w-full max-w-10 rounded-t-md bg-blue-500 transition-all";
        const height = maxTotal > 0 ? (month.total / maxTotal) * 100 : 0;
        bar.style.height = `${height}%`;
        bar.style.minHeight = month.total > 0 ? "4px" : "0";
        const monthLabel = document.createElement("span");
        monthLabel.className = "text-xs text-slate-500 dark:text-slate-400";
        monthLabel.textContent = month.label;
        bar.title = `${month.label} ${month.year}: $${formatCurrency(month.total)}`;
        column.append(amountLabel, bar, monthLabel);
        expenseOverviewChart.appendChild(column);
    });
}
function renderCategoryBreakdown() {
    if (!categoryBreakdownChart || !categoryBreakdownEmpty)
        return;
    categoryBreakdownChart.replaceChildren();
    const filteredExpenses = getFilteredExpenses();
    const categoryTotals = new Map();
    filteredExpenses.forEach((expense) => {
        const currentTotal = categoryTotals.get(expense.category) || 0;
        categoryTotals.set(expense.category, currentTotal + expense.amount);
    });
    const categories = [...categoryTotals.entries()].sort((a, b) => b[1] - a[1]);
    const total = categories.reduce((sum, category) => {
        return sum + category[1];
    }, 0);
    categoryBreakdownEmpty.classList.toggle("hidden", categories.length > 0);
    categories.forEach(([category, amount]) => {
        const wrapper = document.createElement("div");
        const header = document.createElement("div");
        header.className = "mb-2 flex items-center justify-between gap-3";
        const categoryLabel = document.createElement("span");
        categoryLabel.className =
            "text-sm font-medium text-slate-700 dark:text-slate-200";
        categoryLabel.textContent = category;
        const amountLabel = document.createElement("span");
        amountLabel.className =
            "text-sm font-semibold text-slate-900 dark:text-slate-100";
        amountLabel.textContent = formatCurrency(amount);
        header.append(categoryLabel, amountLabel);
        const track = document.createElement("div");
        track.className =
            "h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700";
        const bar = document.createElement("div");
        bar.className = "h-full rounded-full bg-blue-500 transition-all";
        const percentage = total > 0 ? (amount / total) * 100 : 0;
        bar.style.width = `${percentage}%`;
        track.appendChild(bar);
        wrapper.append(header, track);
        categoryBreakdownChart.appendChild(wrapper);
    });
}
// Update all reports
function updateReports() {
    renderExpenseOverview();
    renderCategoryBreakdown();
}
// Add or edit an expense
if (expenseForm &&
    descriptionInput &&
    amountInput &&
    categoryInput &&
    dateInput &&
    categoryDropdownBtn &&
    datePickerBtn) {
    expenseForm.addEventListener("submit", (event) => {
        event.preventDefault();
        clearFormErrors();
        const description = descriptionInput.value.trim();
        const amount = Number(amountInput.value);
        const category = categoryInput.value;
        const date = dateInput.value;
        if (description === "") {
            showFieldError(descriptionError, "Please enter an expense description.");
            descriptionInput.focus();
            return;
        }
        if (amountInput.value.trim() === "" ||
            !Number.isFinite(amount) ||
            amount <= 0) {
            showFieldError(amountError, "Please enter a valid amount greater than zero.");
            amountInput.focus();
            return;
        }
        if (category === "") {
            showFieldError(categoryError, "Please select a category.");
            categoryDropdownBtn.focus();
            return;
        }
        if (!isValidDate(date)) {
            showFieldError(dateError, "Please select a valid date.");
            datePickerBtn.focus();
            return;
        }
        let updatedExpenses;
        if (editingExpenseId) {
            updatedExpenses = expenses.map((item) => {
                if (item.id === editingExpenseId) {
                    return {
                        ...item,
                        description,
                        amount,
                        category,
                        date,
                    };
                }
                return item;
            });
        }
        else {
            const newExpense = {
                id: crypto.randomUUID(),
                description,
                amount,
                category,
                date,
            };
            updatedExpenses = [...expenses, newExpense];
        }
        const saved = saveExpenses(updatedExpenses);
        if (!saved) {
            return;
        }
        expenses = updatedExpenses;
        editingExpenseId = null;
        renderExpenses();
        updateStatistics();
        updateReports();
        renderBudgets();
        updateBudgetStatistics();
        expenseForm.reset();
        setSelectedCategory("");
        clearFormErrors();
        closeExpenseModal();
    });
}
// Update selected period
function updatePeriodDropdown() {
    if (!periodFilter || !periodDropdownLabel)
        return;
    const selectedOption = [...periodOptionButtons].find((option) => {
        return option.dataset.period === periodFilter.value;
    });
    if (!selectedOption)
        return;
    periodDropdownLabel.textContent = selectedOption.textContent?.trim() ?? "";
    periodOptionButtons.forEach((option) => {
        const isSelected = option === selectedOption;
        option.classList.toggle("bg-blue-100", isSelected);
        option.classList.toggle("font-semibold", isSelected);
        option.classList.toggle("text-blue-700", isSelected);
        option.classList.toggle("dark:bg-slate-600", isSelected);
        option.classList.toggle("dark:text-white", isSelected);
        option.setAttribute("aria-selected", String(isSelected));
    });
}
// Close period dropdown
function closePeriodDropdown() {
    if (!periodDropdownOptions || !periodDropdownBtn)
        return;
    periodDropdownOptions.classList.add("hidden");
    periodDropdownBtn.setAttribute("aria-expanded", "false");
}
if (periodDropdownBtn && periodDropdownOptions) {
    periodDropdownBtn.addEventListener("click", () => {
        const isOpen = periodDropdownBtn.getAttribute("aria-expanded") === "true";
        periodDropdownOptions.classList.toggle("hidden", isOpen);
        periodDropdownBtn.setAttribute("aria-expanded", String(!isOpen));
    });
}
// Select period
periodOptionButtons.forEach((option) => {
    option.addEventListener("click", () => {
        if (!periodFilter || !option.dataset.period)
            return;
        periodFilter.value = option.dataset.period;
        localStorage.setItem("period", periodFilter.value);
        updatePeriodDropdown();
        closePeriodDropdown();
        renderExpenses();
        updateStatistics();
        updateReports();
    });
});
// Close dropdown when clicking outside
document.addEventListener("click", (event) => {
    if (periodDropdown &&
        event.target instanceof Node &&
        !periodDropdown.contains(event.target)) {
        closePeriodDropdown();
    }
});
// Initial page render
updatePeriodDropdown();
renderExpenses();
updateStatistics();
updateReports();
renderBudgets();
updateBudgetStatistics();
updateCurrencyDropdown();
//# sourceMappingURL=main.js.map