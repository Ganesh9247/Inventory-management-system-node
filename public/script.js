const API_URL = "http://localhost:3000/api/items";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("addItemForm");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const quantity = document.getElementById("quantity").value;
      const price = document.getElementById("price").value;

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, quantity, price })
      });

      const data = await res.json();
      alert(data.message);
      form.reset();
    });
  }

  const tableBody = document.querySelector("tbody");
  if (tableBody) {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        tableBody.innerHTML = "";
        data.forEach((item) => {
          const row = document.createElement("tr");
          row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${item.price}</td>
            <td><button onclick="deleteItem(${item.id})">Delete</button></td>`;
          tableBody.appendChild(row);
        });
      });
  }
});

async function deleteItem(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  const data = await res.json();
  alert(data.message);
  location.reload();
}
