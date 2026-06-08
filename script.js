function scrollToBooking(){
  document.getElementById('booking').scrollIntoView({behavior:'smooth'});
}
document.querySelector('form').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Booking request saved in demo mode. Real version can send email, WhatsApp, or save to backend.');
});
