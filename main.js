// Handle Search Form Submission
document.getElementById('searchForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Searching for trips...');
});

// Handle Booking Form Submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Booking Submitted! We will contact you soon.');
});