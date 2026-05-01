const form = document.getElementById("contactForm");
const list = document.getElementById("contactList");
const search = document.getElementById("search");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function displayContacts(filter = "") {
  list.innerHTML = "";

  contacts
    .filter(c => c.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach((contact, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${contact.name} - ${contact.email} - ${contact.phone}
        <button class="delete" onclick="deleteContact(${index})">X</button>
      `;
      list.appendChild(li);
    });
    li.style.opacity = "0";
setTimeout(() => li.style.opacity = "1", 50);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  contacts.push({ name, email, phone });
  saveContacts();
  displayContacts();

  form.reset();
});

function deleteContact(index) {
  contacts.splice(index, 1);
  saveContacts();
  displayContacts();
}

search.addEventListener("input", (e) => {
  displayContacts(e.target.value);
});
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const value = search.value;
  displayContacts(value);
});
// initial display
displayContacts();