document.addEventListener('DOMContentLoaded', () => {
    const adoptButtons = document.querySelectorAll('.adopt-btn');
    const careButtons = document.querySelectorAll('.care-btn');

    adoptButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Adoption process started for this pet!');
        });
    });
// Detect scroll to trigger story animations
window.addEventListener('scroll', function () {
    const storyContainers = document.querySelectorAll('.story-container');
    const triggerHeight = window.innerHeight / 1.3;

    storyContainers.forEach(container => {
        const containerTop = container.getBoundingClientRect().top;

        if (containerTop < triggerHeight) {
            container.classList.add('visible');
        }
    });
});
// You can expand this JS for functionalities like opening modals, form submissions, etc.
document.querySelectorAll('.adopt-btn').forEach(button => {
    button.addEventListener('click', function() {
        alert("Thank you for choosing to adopt! We'll contact you soon.");
    });
});


// Example for 'Add a Pet' button (can be expanded to link to an add-pet form)
document.querySelector('.add-pet-btn').addEventListener('click', function() {
    alert("Redirecting to Add a Pet form...");
    // Redirect or open a modal for adding a new pet
});

// Scroll Animation using IntersectionObserver
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});

// Select all service containers and observe them
document.querySelectorAll('.story-container').forEach(container => {
    observer.observe(container);
});
// Unified JavaScript for Grooming, Veterinarian, and Training Services

// Selecting the 'Book Now' button
const bookNowBtn = document.getElementById('bookNowBtn');

// Action when 'Book Now' button is clicked
bookNowBtn.addEventListener('click', function() {
    alert('Thank you for choosing our services! Please call us at +123-456-7890 to schedule an appointment.');
});

// Function to apply page-specific styling dynamically
function applyPageStyling(page) {
    const body = document.body;
    const h1 = document.querySelector('h1');
    const h2 = document.querySelector('h2');
    const h3s = document.querySelectorAll('h3');
    
    switch (page) {
        case 'grooming':
            body.classList.add('grooming-body');
            h1.classList.add('grooming');
            h2.classList.add('grooming');
            h3s.forEach(h3 => h3.classList.add('grooming'));
            document.querySelector('.btn').style.backgroundColor = '#ec407a'; // Pink button for grooming
            break;
        case 'veterinarian':
            body.classList.add('veterinarian-body');
            h1.classList.add('veterinarian');
            h2.classList.add('veterinarian');
            h3s.forEach(h3 => h3.classList.add('veterinarian'));
            document.querySelector('.btn').style.backgroundColor = '#42a5f5'; // Blue button for veterinarian
            break;
        case 'training':
            body.classList.add('training-body');
            h1.classList.add('training');
            h2.classList.add('training');
            h3s.forEach(h3 => h3.classList.add('training'));
            document.querySelector('.btn').style.backgroundColor = '#66bb6a'; // Green button for training
            break;
        default:
            console.log('Page not found.');
    }
}

// Apply the correct styling based on the page name
// Example: Change the argument based on the page you're loading
applyPageStyling('grooming'); // Change to 'veterinarian' or 'training' accordingly


    careButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Here are some pet care tips for this pet!');
        });
    });
});
// Ensure the script runs after page load
document.addEventListener("DOMContentLoaded", () => {
    console.log("Script loaded!");

    // ========== SERVICE DETAILS PAGE ==========
    const continueBtn = document.getElementById("continue-btn");
    if (continueBtn) {
        continueBtn.addEventListener("click", () => {
            console.log("Continue button clicked!");
            window.location.href = "payment-mode.html";
        });
    }

    // ========== PAYMENT MODE PAGE ==========
    const paymentOptions = document.querySelectorAll(".payment-options button");
    if (paymentOptions.length > 0) {
        paymentOptions.forEach((button) => {
            button.addEventListener("click", () => {
                const method = button.innerText.toLowerCase().replace(" ", "");
                console.log("Payment Method Selected:", method);
                window.location.href = `payment.html?method=${method}`;
            });
        });
    }

    // ========== PAYMENT PAGE ==========
    const urlParams = new URLSearchParams(window.location.search);
    const method = urlParams.get("method");

    if (method) {
        const paymentMethodElement = document.getElementById("payment-method");
        const qrCodeElement = document.getElementById("qr-code");
        const cardDetailsElement = document.getElementById("card-details");

        if (paymentMethodElement) {
            paymentMethodElement.innerText = "Payment Method: " + method.toUpperCase();
        }

        if (qrCodeElement && cardDetailsElement) {
            // Show QR code for GPay/PhonePe
            if (method === "gpay" || method === "phonepe") {
                qrCodeElement.style.display = "block";
            } else {
                // Show card details for Visa/Credit Card/Net Banking
                cardDetailsElement.style.display = "block";
            }
        }
    }

    // ========== CONFIRM PAYMENT ==========
    const payBtn = document.getElementById("pay-btn");
    if (payBtn) {
        payBtn.addEventListener("click", () => {
            console.log("Payment processing...");
            const container = document.querySelector(".container");
            container.innerHTML = '<div class="spinner"></div><h2>Processing Payment...</h2>';
            
            setTimeout(() => {
                window.location.href = "confirmation.html";
            }, 3000);
        });
    }
});
