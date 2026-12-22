const first = document.getElementById('num1');
const second = document.getElementById('num2');
const output = document.getElementById('result');
const error = document.getElementById('error');

function values() {
    return [Number(first.value), Number(second.value)];
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}

document.querySelectorAll('button[data-op]').forEach((button) => {
    button.addEventListener('click', () => {
        if (first.value === '' || second.value === '') {
            error.textContent = 'Please enter both numbers.';
            return;
        }

        const [a, b] = values();
        let answer;

        switch (button.dataset.op) {
            case 'add':
                answer = add(a, b);
                break;
            case 'subtract':
                answer = subtract(a, b);
                break;
            case 'multiply':
                answer = multiply(a, b);
                break;
            case 'divide':
                answer = divide(a, b);
                break;
        }

        if (answer === null) {
            error.textContent = 'Cannot divide by zero. Please enter a non-zero second number.';
            output.textContent = '—';
            return;
        }

        error.textContent = '';
        output.textContent = Number.isInteger(answer)
            ? answer
            : parseFloat(answer.toFixed(6));
    });
});
