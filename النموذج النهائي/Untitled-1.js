window.addEventListener('scroll', function() {
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 0);
});

document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.querySelector('.booking-form');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            let ownerName = document.getElementById('owner-name').value.trim();
            let petName = document.getElementById('pet-name').value.trim();
            let service = document.getElementById('service').value;
            
            if (ownerName === "" || petName === "" || service === "") {
                alert("يرجى التأكد من تعبئة اسمك، اسم الكلب، واختيار الباقة!");
            } else {
                alert("شكراً لك يا " + ownerName + "!\nتم استلام طلب الحجز لكلبك (" + petName + ") بنجاح 🐾.\nسنتواصل معك قريباً لتأكيد الموعد.");
                bookingForm.reset(); 
            }
        });
    }
});

function increaseFontSize() {
    document.body.style.fontSize = "120%"; 
}

function resetFontSize() {
    document.body.style.fontSize = "100%"; 
}