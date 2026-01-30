async function onLoad(){
    let body="";
    let count = 0;

   fetch('http://localhost:8080/car/get-all')
     .then(response => response.json())
     .then(data => {
        console.log(data);
        
         data.forEach(car => {
            body+=`<div class="car-card" data-category="${car.category}" data-transmission="${car.transmission}" data-price="${car.price}">
                    <div class="card-image">
                        <img src="${car.imgUrl}" alt="${car.name}">
                    </div>
                    <div class="card-content">
                        <div class="card-header">
                            <div>
                                <h3 class="car-name">${car.model}</h3>
                                <p class="car-category">Sports</p>
                            </div>
                            <div class="car-price">
                                <span class="price">$${car.pricePerDay}</span>
                                <span class="price-period">per day</span>
                            </div>
                        </div>
                        <div class="car-specs">
                            <div class="spec">
                                <i class="fas fa-user"></i>
                                <span>${car.seatCapacity} Seats</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-cog"></i>
                                <span>${car.transmission}</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-gas-pump"></i>
                                <span>${car.fuelType}</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-tachometer-alt"></i>
                                <span>200 mi/day</span>
                            </div>
                        </div>
                        <button class="book-btn">Book Now</button>
                    </div>
                </div>`;
                count++;
         });
         document.getElementById('carGrid').innerHTML = body;
         document.getElementById('carCount').textContent = count;
     })
     .catch(error => {
         console.error('Error loading data:', error);
     });
    
}

onLoad();


async function loadByPrice() {
    let body="";
    let count = 0;
    console.log("http://localhost:8080/car/get-all-by-price/"+parseFloat(document.getElementById('priceRange').value));

   fetch('http://localhost:8080/car/get-all-by-price/'+parseFloat(document.getElementById('priceRange').value))
     .then(response => response.json())
     .then(data => {
         data.forEach(car => {
            body+=`<div class="car-card" data-category="${car.category}" data-transmission="${car.transmission}" data-price="${car.price}">
                    <div class="card-image">
                        <img src="${car.imgUrl}" alt="${car.name}">
                    </div>
                    <div class="card-content">
                        <div class="card-header">
                            <div>
                                <h3 class="car-name">${car.model}</h3>
                                <p class="car-category">Sports</p>
                            </div>
                            <div class="car-price">
                                <span class="price">$${car.pricePerDay}</span>
                                <span class="price-period">per day</span>
                            </div>
                        </div>
                        <div class="car-specs">
                            <div class="spec">
                                <i class="fas fa-user"></i>
                                <span>${car.seatCapacity} Seats</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-cog"></i>
                                <span>${car.transmission}</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-gas-pump"></i>
                                <span>Gasoline</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-tachometer-alt"></i>
                                <span>200 mi/day</span>
                            </div>
                        </div>
                        <button class="book-btn">Book Now</button>
                    </div>
                </div>`;
                count++;
         });
         document.getElementById('carGrid').innerHTML = body;
         document.getElementById('carCount').textContent = count;
     })
     .catch(error => {
         console.error('Error loading data:', error);
     });
}


async function loadByCategory() {
    let body="";
    let count = 0;

    if(document.getElementById('categorySelect').value=="" || document.getElementById('categorySelect').value=="All Types"){
        onLoad();
        return;
    }

    fetch('http://localhost:8080/car/get-all-by-category/'+document.getElementById('categorySelect').value)
    .then(response => response.json())
    .then(data => {
       data.forEach(car => {
            body+=`<div class="car-card" data-category="${car.category}" data-transmission="${car.transmission}" data-price="${car.price}">
                    <div class="card-image">
                        <img src="${car.imgUrl}" alt="${car.name}">
                    </div>
                    <div class="card-content">
                        <div class="card-header">
                            <div>
                                <h3 class="car-name">${car.model}</h3>
                                <p class="car-category">Sports</p>
                            </div>
                            <div class="car-price">
                                <span class="price">$${car.pricePerDay}</span>
                                <span class="price-period">per day</span>
                            </div>
                        </div>
                        <div class="car-specs">
                            <div class="spec">
                                <i class="fas fa-user"></i>
                                <span>${car.seatCapacity} Seats</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-cog"></i>
                                <span>${car.transmission}</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-gas-pump"></i>
                                <span>Gasoline</span>
                            </div>
                            <div class="spec">
                                <i class="fas fa-tachometer-alt"></i>
                                <span>200 mi/day</span>
                            </div>
                        </div>
                        <button class="book-btn">Book Now</button>
                    </div>
                </div>`;
                count++;
        });
        document.getElementById('carGrid').innerHTML = body;
        document.getElementById('carCount').textContent = count;
    });
}
