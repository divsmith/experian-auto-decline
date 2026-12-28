(function () {
    'use strict';

    // Guessed wording: replace with the real button text
    const DECLINE_TEXT = /no,? thanks|not now|decline|maybe later|continue with free/i;
    const clicked = new WeakSet();

    function attemptDecline() {
        const button = [...document.querySelectorAll('button.ecs-next-button--secondary')]
            .find(b => !b.disabled && !clicked.has(b) && DECLINE_TEXT.test(b.textContent));
        if (button) {
            clicked.add(button);
            button.click();
        }
    }

    new MutationObserver(attemptDecline).observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'disabled'],
    });
    attemptDecline();
})();
