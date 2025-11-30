/* script.js — interactions for portfolio */
/* Globals and helpers */
document.addEventListener('DOMContentLoaded', function(){
  // set year in footer
  const yrs = new Date().getFullYear();
  ['year','year2','year3','year4','year5','year6'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = yrs;
  });

// DARK / LIGHT MODE FIX
const themeToggleButtons = document.querySelectorAll('#themeToggle');

function toggleTheme() {
  const html = document.documentElement;
  html.classList.toggle('light');

  themeToggleButtons.forEach(btn => {
    const icon = btn.querySelector('i');
    icon.classList.toggle('fa-sun');
    icon.classList.toggle('fa-moon');
  });
}

themeToggleButtons.forEach(btn => btn.addEventListener('click', toggleTheme));

  // mobile menu
  const burger = document.getElementById('burger');
  const navLinks = document.querySelector('.nav-links');
  if(burger){
    burger.addEventListener('click', ()=>{
      navLinks.classList.toggle('open');
    });
  }

  // Typing effect for role
  const roles = ["Java Full Stack Developer","Spring Boot","React.js","SQL","DevOps","Docker","Kubernetes","Jenkins"];
  let idx=0, chr=0, forward=true;
  const typed = document.getElementById('typed-role');
  if(typed){
    setInterval(()=>{
      if(forward){
        typed.textContent = roles[idx].slice(0, ++chr);
        if(chr === roles[idx].length){ forward=false; setTimeout(()=>{},800); }
      } else {
        typed.textContent = roles[idx].slice(0, --chr);
        if(chr===0){ forward=true; idx=(idx+1)%roles.length; }
      }
    }, 120);
  }

  // Scroll spy — highlight nav based on section in viewport
  const sections = document.querySelectorAll('section[id], main section');
  const navLinksList = document.querySelectorAll('.nav-link');
  function onScrollSpy(){
    const scrollPos = window.scrollY + 120;
    sections.forEach(sec=>{
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.id || sec.querySelector('.section-title')?.textContent?.toLowerCase();
      if(scrollPos >= top && scrollPos < top+height){
        navLinksList.forEach(a=>a.classList.remove('active'));
        const link = document.querySelector('.nav-link[href$="'+(id?id+'':'')+'"]');
        if(link) link.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', onScrollSpy);

  // Small fade-in animations when elements appear
  const faders = document.querySelectorAll('.fade-up, .glass');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        entry.target.style.animation = 'fadeUp 0.6s ease forwards';
      }
    });
  }, {threshold:0.12});
  faders.forEach(f=>io.observe(f));

});

// Contact form — EmailJS integration
function sendEmail(e){
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Sending...';
  // collect values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Validate minimal
  if(!name || !email || !message){ status.textContent='Please fill all fields.'; return; }

  // EmailJS parameters — set your own IDs in README
  const serviceID = 'YOUR_SERVICE_ID';
  const templateID = 'YOUR_TEMPLATE_ID';

  const templateParams = {
    from_name: name,
    reply_to: email,
    message: message
  };

  if(typeof emailjs !== 'undefined'){
    emailjs.send(serviceID, templateID, templateParams)
    .then(function(response){
      status.textContent = 'Message sent successfully. Thank you!';
      document.getElementById('contactForm').reset();
    }, function(error){
      status.textContent = 'Failed to send message. ' + (error.text || '');
    });
  } else {
    status.textContent = 'EmailJS not configured. See README for setup.';
  }
}
