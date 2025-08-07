document.addEventListener('DOMContentLoaded', () => {
  fetchVehicles();
});

function fetchVehicles() {
  fetch("http://127.0.0.1:8000/api/vehicles/")
    .then(res => res.json())
    .then(data => {
      console.log("Vehicles:", data);
      displayVehicles(data);
    })
    .catch(err => console.error("Error fetching vehicles:", err));
}

function displayVehicles(vehicles) {
  const container = document.getElementById('vehicle-list');
  if (!container) return;

  container.innerHTML = '';

  if (vehicles.length === 0) {
    container.innerHTML = '<p>No vehicles available.</p>';
    return;
  }

  vehicles.forEach(vehicle => {
    const card = document.createElement('div');
    card.className = 'vehicle-card';
    card.innerHTML = `
      <img src="${vehicle.poster}" alt="${vehicle.model}" />
      <h3>${vehicle.model}</h3>
      <p><strong>Brand:</strong> ${vehicle.brand}</p>
      <p><strong>Category:</strong> ${vehicle.category}</p>
      <p><strong>Mileage:</strong> ${vehicle.mileage} km/l</p>
      <p><strong>Speed:</strong> ${vehicle.speed} km/h</p>
      <p><strong>Price:</strong> ₹${vehicle.price}</p>
      <button class="update-btn" onclick="handleUpdate(${vehicle.id})">Update</button>
      <button class="delete-btn" onclick="deleteVehicle(${vehicle.id})">Delete</button>
    `;
    container.appendChild(card);
  });
}

function deleteVehicle(id) {
  fetch(`http://127.0.0.1:8000/api/vehicles/${id}/`, {
    method: 'DELETE'
  })
    .then(res => {
      if (res.ok) {
        alert("Vehicle deleted");
        fetchVehicles(); // refresh list
      } else {
        alert("Failed to delete");
      }
    })
    .catch(err => console.error("Delete error:", err));
}

// Placeholder for update
function handleUpdate(id) {
  const newModel = prompt("Enter new model name:");
  if (!newModel) return;

  fetch(`http://127.0.0.1:8000/api/vehicles/${id}/`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: newModel })
  })
    .then(res => res.json())
    .then(data => {
      alert("Vehicle updated!");
      fetchVehicles();
    })
    .catch(err => console.error("Update error:", err));
}
