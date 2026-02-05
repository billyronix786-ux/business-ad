document.addEventListener('DOMContentLoaded',function(){
  const form=document.querySelector('.contact form');
  if(form){
    form.addEventListener('submit',async function(e){
      e.preventDefault();
      const formData = new FormData(form);
      const payload = {
        name: formData.get('name') || form.querySelector('input[type="text"]').value,
        email: formData.get('email') || form.querySelector('input[type="email"]').value,
        message: form.querySelector('textarea') ? form.querySelector('textarea').value : ''
      };
      try{
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const json = await res.json();
        if(res.ok){
          alert('Thanks — we\\'ll be in touch!');
          form.reset();
        } else {
          alert(json.error || 'Submission failed');
        }
      } catch(err){
        alert('Network error');
      }
    });
  }
});
