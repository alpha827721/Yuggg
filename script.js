const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        const pageId = item.getAttribute('data-page');

        // Remove active class from all
        navItems.forEach(i => i.classList.remove('active'));
        pages.forEach(p => p.classList.remove('active'));

        // Add active class to clicked item
        item.classList.add('active');
        document.getElementById(pageId).classList.add('active');
    });
});
