
(function(){
  const links = document.querySelectorAll('.navlinks a');
  const path = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if((path === '' && href === 'index.html') || href === path){ a.classList.add('active'); }
  });
})();
