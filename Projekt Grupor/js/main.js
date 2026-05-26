function openSidebar() {
document.getElementById('sidebar').classList.add('open');
document.getElementById('overlay').classList.add('show');
}
function closeSidebar() {
document.getElementById('sidebar').classList.remove('open');
document.getElementById('overlay').classList.remove('show');
}

document.querySelector('.nav-cta').addEventListener('click', function() {
document.getElementById('sidebar').classList.add('open');
document.getElementById('overlay').classList.add('show');
});

document.querySelector('.sidebar-close').addEventListener('click', function() {
document.getElementById('sidebar').classList.remove('open');
document.getElementById('overlay').classList.remove('show');
});

document.getElementById('overlay').addEventListener('click', function() {
document.getElementById('sidebar').classList.remove('open');
document.getElementById('overlay').classList.remove('show');
});