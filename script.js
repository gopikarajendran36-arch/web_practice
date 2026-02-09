function showTab(tabName) {
    const buttons = document.querySelectorAll('.tab-btn');
    const form = document.getElementById('regForm');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    
    if(tabName === 'login') {
        event.target.classList.add('active');
        form.innerHTML = `
            <input type="email" placeholder="Email Address" required>
            <input type="password" placeholder="Password" required>
            <button type="submit" class="submit-btn">Login</button>
        `;
    } else {
        location.reload(); 
    }
}

document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for registering! We will contact you soon.');
});