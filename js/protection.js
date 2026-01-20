// ===================================
// Website Protection Script
// ===================================

(function() {
    'use strict';

    // Disable right-click context menu
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    }, false);

    // Disable text selection
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    }, false);

    // Disable copying
    document.addEventListener('copy', function(e) {
        e.preventDefault();
        return false;
    }, false);

    // Disable cut
    document.addEventListener('cut', function(e) {
        e.preventDefault();
        return false;
    }, false);

    // Disable paste
    document.addEventListener('paste', function(e) {
        e.preventDefault();
        return false;
    }, false);

    // Disable drag and drop
    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    }, false);

    // Disable keyboard shortcuts for copying/saving
    document.addEventListener('keydown', function(e) {
        // Disable Ctrl+C, Ctrl+X, Ctrl+A, Ctrl+S, Ctrl+U (view source)
        if (e.ctrlKey || e.metaKey) {
            if (e.keyCode === 67 || // C
                e.keyCode === 88 || // X
                e.keyCode === 65 || // A
                e.keyCode === 83 || // S
                e.keyCode === 85 || // U
                e.keyCode === 80 || // P (print)
                e.keyCode === 73) { // I (inspect)
                e.preventDefault();
                return false;
            }
        }

        // Disable F12 (Developer Tools)
        if (e.keyCode === 123) {
            e.preventDefault();
            return false;
        }

        // Disable Ctrl+Shift+I (Developer Tools)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
            e.preventDefault();
            return false;
        }

        // Disable Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
            e.preventDefault();
            return false;
        }

        // Disable Ctrl+Shift+C (Inspect Element)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
            e.preventDefault();
            return false;
        }
    }, false);

    // Disable image dragging
    document.querySelectorAll('img').forEach(function(img) {
        img.addEventListener('dragstart', function(e) {
            e.preventDefault();
            return false;
        });
        img.setAttribute('draggable', 'false');
    });

    // Add CSS to prevent text selection
    const style = document.createElement('style');
    style.textContent = `
        * {
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
            -webkit-touch-callout: none;
        }

        input, textarea {
            -webkit-user-select: text;
            -moz-user-select: text;
            -ms-user-select: text;
            user-select: text;
        }

        img {
            -webkit-user-drag: none;
            -khtml-user-drag: none;
            -moz-user-drag: none;
            -o-user-drag: none;
            user-drag: none;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);

    // Disable Developer Tools detection
    const devtools = {
        isOpen: false,
        orientation: null
    };

    const threshold = 160;

    const emitEvent = (isOpen, orientation) => {
        window.dispatchEvent(new CustomEvent('devtoolschange', {
            detail: {
                isOpen,
                orientation
            }
        }));
    };

    const checkDevTools = () => {
        const widthThreshold = window.outerWidth - window.innerWidth > threshold;
        const heightThreshold = window.outerHeight - window.innerHeight > threshold;
        const orientation = widthThreshold ? 'vertical' : 'horizontal';

        if (!(heightThreshold && widthThreshold) &&
            ((window.Firebug && window.Firebug.chrome && window.Firebug.chrome.isInitialized) || widthThreshold || heightThreshold)) {
            if (!devtools.isOpen || devtools.orientation !== orientation) {
                emitEvent(true, orientation);
            }

            devtools.isOpen = true;
            devtools.orientation = orientation;
        } else {
            if (devtools.isOpen) {
                emitEvent(false, null);
            }

            devtools.isOpen = false;
            devtools.orientation = null;
        }
    };

    setInterval(checkDevTools, 500);

    // Console warning
    console.log('%cSTOP!', 'color: red; font-size: 60px; font-weight: bold;');
    console.log('%cDiese Website ist urheberrechtlich geschützt.', 'color: #00ff41; font-size: 20px;');
    console.log('%cDas Kopieren oder Verwenden von Code ist nicht gestattet.', 'color: #00ff41; font-size: 16px;');

    // Watermark in console
    const watermark = `
    ╔═══════════════════════════════════════╗
    ║   © 2026 H&G Service                  ║
    ║   Alle Rechte vorbehalten             ║
    ║   Made by Mas0n1x                     ║
    ║   https://mas0n1x.online              ║
    ╚═══════════════════════════════════════╝
    `;
    console.log('%c' + watermark, 'color: #00ff41; font-family: monospace;');

})();
