document.addEventListener('DOMContentLoaded', function() {
    const helloElement = document.getElementById('hello');
    
    helloElement.addEventListener('click', function() {
        helloElement.style.color = helloElement.style.color === 'yellow' ? 'white' : 'yellow';
        helloElement.style.transform = helloElement.style.transform === 'scale(1.1)' ? 'scale(1)' : 'scale(1.1)';
        helloElement.style.transition = 'all 0.3s ease';
    });
});