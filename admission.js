document.getElementById('admissionForm').addEventListener('submit', function(e){
  e.preventDefault();

  const requiredFields = ['firstName','lastName','dob','gender','address','phone','course','guardian','photo'];
  for(let id of requiredFields){
    const el = document.getElementById(id);
    if(!el.value.trim()){ alert('Please fill out '+id); el.focus(); return; }
  }

  const namePattern = /^[A-Za-z\s]+$/;
  const phonePattern = /^[9][0-9]{9}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(!namePattern.test(document.getElementById('firstName').value.trim())){
    alert('First name must contain only letters'); return;
  }
  if(!namePattern.test(document.getElementById('lastName').value.trim())){
    alert('Last name must contain only letters'); return;
  }
  if(!phonePattern.test(document.getElementById('phone').value.trim())){
    alert('Enter valid 10-digit Nepali mobile number'); return;
  }

  const email = document.getElementById('email').value.trim();
  if(email && !emailPattern.test(email)){ alert('Enter a valid email'); return; }

  alert('🎉 Your application has been submitted successfully!');
  window.location.href = 'thank.html';
});
