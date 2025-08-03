document.addEventListener('DOMContentLoaded', () => {
    const servicesList = document.getElementById('services-list');
    const serviceSelect = document.getElementById('service-select');
    const bookingForm = document.getElementById('booking-form');

    const apiUrl = 'http://localhost:8000/api';

    // Fetch services and populate the list and select dropdown
    fetch(`${apiUrl}/services`)
        .then(response => response.json())
        .then(services => {
            services.forEach(service => {
                // Add to services list
                const serviceDiv = document.createElement('div');
                serviceDiv.className = 'service';
                serviceDiv.innerHTML = `
                    <h3>${service.nom}</h3>
                    <p>${service.description}</p>
                    <p><strong>Durée:</strong> ${service.duree} minutes</p>
                    <p><strong>Prix:</strong> ${service.prix} €</p>
                `;
                servicesList.appendChild(serviceDiv);

                // Add to select dropdown
                const option = document.createElement('option');
                option.value = service.id;
                option.textContent = service.nom;
                serviceSelect.appendChild(option);
            });
        })
        .catch(error => {
            console.error('Erreur lors de la récupération des services:', error);
            servicesList.innerHTML = '<p>Impossible de charger les services. Veuillez réessayer plus tard.</p>';
        });

    // Handle booking form submission
    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(bookingForm);
        const bookingData = {
            serviceId: formData.get('service'),
            date: formData.get('date'),
            time: formData.get('time'),
            name: formData.get('name'),
            email: formData.get('email')
        };

        fetch(`${apiUrl}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                alert('Votre réservation a été effectuée avec succès!');
                bookingForm.reset();
            } else {
                alert('Un problème est survenu lors de la réservation.');
            }
        })
        .catch(error => {
            console.error('Erreur lors de la réservation:', error);
            alert('Impossible de se connecter au serveur de réservation.');
        });
    });
});
