function addCar(){
    const newCar = {
    categoryId: document.getElementById('car-category').value,
    imgUrl:     document.getElementById('car-image-url').value,
    brand: document.getElementById('car-brand').value,
    model: document.getElementById('car-model').value,
    licensePlate: document.getElementById('car-license-plate').value,
    fuelType: document.getElementById('car-fuel-type').value,
    seatCapacity: parseInt(document.getElementById('car-seat-capacity').value, 10),
    pricePerDay: parseFloat(document.getElementById('car-price-per-day').value),
    isActive: true
    };

    console.log(newCar);
    

    fetch('http://localhost:8080/car/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newCar)
    })
    .catch(error => console.error('Error:', error));

    Swal.fire({
    title: "Car Added Successfully!",
    text: "The car has been added to the inventory.",
    icon: "success",
    confirmButtonText: "OK"
    });
}