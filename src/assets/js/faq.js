// Accessible FAQ accordion. Answers are visible in the HTML (so they work without JS);
// this script collapses them and turns each question into a toggle button.
document.querySelectorAll('.faq-item__question').forEach((button) => {
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    if (!answer) return;

    button.setAttribute('aria-expanded', 'false');
    answer.hidden = true;

    button.addEventListener('click', () => {
        const open = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
        answer.hidden = !open;
    });
});
