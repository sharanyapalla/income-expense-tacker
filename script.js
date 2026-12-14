let transactions =
  JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("form");
const list = document.getElementById("list");

function showTransactions() {
  list.innerHTML = "";
  let income = 0;
  let expenses = 0;

  transactions.forEach((item, index) => {
    if (item.type === "income") income += item.amount;
    else expenses += item.amount;

    const li = document.createElement("li");
    li.textContent =
      `${item.description} | ${item.category} | ${item.date} | ₹${item.amount} (${item.type}) `;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      transactions.splice(index, 1);
      saveAndShow();
    };

    li.appendChild(del);
    list.appendChild(li);
  });

  document.getElementById("income").textContent = income;
  document.getElementById("expenses").textContent = expenses;
  document.getElementById("balance").textContent = income - expenses;
}

function saveAndShow() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
  showTransactions();
}

form.onsubmit = (event) => {
  event.preventDefault();

  transactions.push({
    description: document.getElementById("description").value,
    amount: Number(document.getElementById("amount").value),
    type: document.getElementById("type").value,
    category: document.getElementById("category").value,
    date: document.getElementById("date").value
  });

  form.reset();
  saveAndShow();
};

showTransactions();