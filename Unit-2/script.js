const form = document.getElementById('regForm');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) {
        return;
    }

    const name = form.elements.name.value.trim();
    const category = form.elements.category.value;
    document.getElementById('message').textContent =
        `Thank you, ${name}! Your ${category} registration is received.`;
});

form.addEventListener('reset', () => {
    document.getElementById('message').textContent = '';
});
