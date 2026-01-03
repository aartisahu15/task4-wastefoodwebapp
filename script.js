// SIMPLE BUTTON ALERT (Task 1)
function showMessage() {
    alert("Thank you for showing interest! More features are coming soon.");
}



// ------------------------------
// FORM VALIDATION (Task 2)
// ------------------------------

const form = document.getElementById("donationForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let food = document.getElementById("food").value.trim();
        let qty = document.getElementById("quantity").value.trim();
        let address = document.getElementById("address").value.trim();

        if (name === "" || email === "" || food === "" || qty === "" || address === "") {
            alert("Please fill out all fields.");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Enter a valid email address!");
            return;
        }

        alert("Donation submitted successfully!");
        form.reset();
    });
}



// ------------------------------
// DYNAMIC DONATION LIST (Task 2)
// ------------------------------

// =========================
// TO-DO / NOTES WITH LOCAL STORAGE (TASK 4)
// =========================

const donationInput = document.getElementById("donationInput");
const addDonationBtn = document.getElementById("addDonationBtn");
const donationList = document.getElementById("donationList");

// Load saved items when page loads
window.addEventListener("load", loadItems);

function loadItems() {
    const items = JSON.parse(localStorage.getItem("donations")) || [];
    items.forEach(item => addItemToDOM(item));
}

// Add new item
if (addDonationBtn) {
    addDonationBtn.addEventListener("click", () => {
        const value = donationInput.value.trim();
        if (value === "") {
            alert("Please enter something");
            return;
        }

        addItemToDOM(value);
        saveItem(value);
        donationInput.value = "";
    });
}

// Add item to UI
function addItemToDOM(value) {
    const li = document.createElement("li");
    li.innerHTML = `
        ${value}
        <button class="delete-btn">Delete</button>
    `;

    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
        removeItem(value);
    });

    donationList.appendChild(li);
}

// Save to local storage
function saveItem(value) {
    const items = JSON.parse(localStorage.getItem("donations")) || [];
    items.push(value);
    localStorage.setItem("donations", JSON.stringify(items));
}

// Remove from local storage
function removeItem(value) {
    let items = JSON.parse(localStorage.getItem("donations")) || [];
    items = items.filter(item => item !== value);
    localStorage.setItem("donations", JSON.stringify(items));
}


// =========================
// QUIZ LOGIC 
// =========================

const quizData = [
    {
        question: "What is the main goal of food donation?",
        options: [
            "Increase food prices",
            "Reduce food waste and help people",
            "Store food for long time",
            "Sell leftover food"
        ],
        correct: 1
    },
    {
        question: "Which organization usually accepts food donations?",
        options: [
            "Banks",
            "NGOs and shelters",
            "Shopping malls",
            "Factories"
        ],
        correct: 1
    },
    {
        question: "Which food should NOT be donated?",
        options: [
            "Fresh cooked food",
            "Packaged food",
            "Expired food",
            "Dry food"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    const current = quizData[currentQuestion];
    questionEl.textContent = current.question;

    optionButtons.forEach((btn, index) => {
        btn.textContent = current.options[index];
        btn.style.backgroundColor = "#f0f0f0";
        btn.disabled = false;
    });

    scoreEl.textContent = "";
}

optionButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        if (index === quizData[currentQuestion].correct) {
            btn.style.backgroundColor = "#2e8b57";
            score++;
        } else {
            btn.style.backgroundColor = "#d9534f";
        }

        optionButtons.forEach(b => b.disabled = true);
    });
});

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "Quiz Completed 🎉";
        document.querySelector(".options").style.display = "none";
        nextBtn.style.display = "none";
        scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
    }
});

loadQuestion();


// =========================
// API FETCH 
// =========================

const jokeBtn = document.getElementById("jokeBtn");
const jokeEl = document.getElementById("joke");

if (jokeBtn) {
    jokeBtn.addEventListener("click", () => {
        fetch("https://official-joke-api.appspot.com/random_joke")
            .then(response => response.json())
            .then(data => {
                jokeEl.textContent = data.setup + " 😂 " + data.punchline;
            })
            .catch(error => {
                jokeEl.textContent = "Failed to load joke. Please try again.";
            });
    });
}


// =========================
// PRODUCT FILTER & SORT (TASK 4)
// =========================

const products = [
    { name: "Vegetable Rice", category: "veg", quantity: 10, rating: 4.5 },
    { name: "Chicken Curry", category: "nonveg", quantity: 5, rating: 4.2 },
    { name: "Bread Pack", category: "packaged", quantity: 20, rating: 4.8 },
    { name: "Fruit Salad", category: "veg", quantity: 8, rating: 4.6 }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
        const div = document.createElement("div");
        div.className = "product-card";
        div.innerHTML = `
            <h4>${p.name}</h4>
            <p>Category: ${p.category}</p>
            <p>Quantity: ${p.quantity}</p>
            <p>Rating: ${p.rating}</p>
        `;
        productList.appendChild(div);
    });
}

function applyFilters() {
    let filtered = [...products];

    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }

    if (sortSelect.value === "quantity") {
        filtered.sort((a, b) => b.quantity - a.quantity);
    } else if (sortSelect.value === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    displayProducts(filtered);
}

if (categoryFilter && sortSelect) {
    categoryFilter.addEventListener("change", applyFilters);
    sortSelect.addEventListener("change", applyFilters);
}

displayProducts(products);
