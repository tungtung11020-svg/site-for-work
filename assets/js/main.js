(function () {
    'use strict';

    var TELEGRAM_HANDLE = 'yourhandle';
    var ENCODED_BASE = 'aHR0cHM6Ly90Lm1lLw==';

    function decodeUrl(encoded) {
        try {
            var decoder = typeof atob === 'function' ? atob : function (value) {
                return window.atob(value);
            };
            return decoder(encoded);
        } catch (error) {
            return 'https://t.me/';
        }
    }

    function openTelegram(event) {
        event.preventDefault();
        var telegramUrl = decodeUrl(ENCODED_BASE) + TELEGRAM_HANDLE;
        window.open(telegramUrl, '_blank', 'noopener,noreferrer');
    }

    function bindTelegram(button) {
        if (button) {
            button.addEventListener('click', openTelegram);
        }
    }

    function initTelegramButtons() {
        bindTelegram(document.getElementById('telegramBtn'));
        bindTelegram(document.getElementById('telegramBtnCta'));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTelegramButtons);
    } else {
        initTelegramButtons();
    }
})();
