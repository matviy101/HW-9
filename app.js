const contactForm = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");

function getContacts() {
    const contacts = localStorage.getItem("contacts");
    return contacts ? JSON.parse(contacts) : [];
}

function saveContacts(contacts) {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

function displayContacts() {
    const contacts = getContacts();
    contactList.innerHTML = "";

    contacts.forEach((contact, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${contact.firstName}</td>
      <td>${contact.lastName}</td>
      <td>${contact.phone}</td>
      <td>${contact.email}</td>
      <td>
        <button onclick="editContact(${index})">Edit</button>
        <button onclick="deleteContact(${index})">Delete</button>
      </td>
      `;
      contactList.appendChild(row);
    });
}

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const newContact = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value
    };

     const contacts = getContacts();
  contacts.push(newContact);
  saveContacts(contacts);

  displayContacts();
  contactForm.reset();
});

displayContacts();

function deleteContact(index) {
    const contacts = getContacts();
    contacts.splice(index, 1);
    saveContacts(contacts);
    displayContacts();
}

let editIndex = null; // Track which contact is being edited

// Edit a contact
function editContact(index) {
  const contacts = getContacts();
  const contact = contacts[index];

  // Prefill the form
  document.getElementById("firstName").value = contact.firstName;
  document.getElementById("lastName").value = contact.lastName;
  document.getElementById("phone").value = contact.phone;
  document.getElementById("email").value = contact.email;

  editIndex = index; // Store index for saving later
  contactForm.querySelector("button").textContent = "Update Contact";
}

// Update contact on form submission
contactForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const newContact = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value
  };

  const contacts = getContacts();

  if (editIndex !== null) {
    // Update existing contact
    contacts[editIndex] = newContact;
    editIndex = null;
    contactForm.querySelector("button").textContent = "Add Contact";
  } else {
    // Add new contact
    contacts.push(newContact);
  }

  saveContacts(contacts);
  displayContacts();
  contactForm.reset();
});