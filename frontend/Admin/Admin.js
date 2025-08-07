document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('vehicleForm');
  const successMessage = document.getElementById('successMessage');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const vehicleData = {
      poster: document.getElementById('poster').value,
      model: document.getElementById('model').value,
      brand: document.getElementById('brand').value,
      mileage: document.getElementById('mileage').value,
      speed: document.getElementById('speed').value,
      category: document.getElementById('category').value,
      price: document.getElementById('price').value
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/vehicles/create/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(vehicleData)
      });

      const result = await response.json();

      if (response.ok) {
        successMessage.style.display = 'block';
        form.reset();
      } else {
        alert('Error: ' + JSON.stringify(result));
      }
    } catch (error) {
      console.error('Fetch error:', error);
      alert('Network error occurred');
    }
  });
});
