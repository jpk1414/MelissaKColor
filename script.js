(() => {
  'use strict';

  // Copy-number button inside the desktop Text Melissa panel.
  const copyButton = document.querySelector('.copy-phone');
  if (copyButton) {
    const label = copyButton.querySelector('span');
    let resetTimer = null;

    copyButton.addEventListener('click', async () => {
      const phone = copyButton.dataset.phone || '517-617-2209';
      let copied = false;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(phone);
          copied = true;
        }
      } catch (error) {
        copied = false;
      }

      if (!copied) {
        const tempInput = document.createElement('input');
        tempInput.value = phone;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand('copy');
        } catch (error) {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      if (copied && label) {
        label.textContent = 'Copied!';
        copyButton.classList.add('is-copied');
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          label.textContent = 'Copy number';
          copyButton.classList.remove('is-copied');
        }, 2000);
      }
    });
  }

  // Keep local previews out of the published site's button counts.
  if (!['melissakcolor.com', 'www.melissakcolor.com'].includes(window.location.hostname)) return;

  function track(eventName) {
    if (typeof window.gtag !== 'function') return;
    try {
      window.gtag('event', eventName, {
        send_to: 'G-MZVQWPXLW6',
        transport_type: 'beacon',
      });
    } catch (error) {
      // Analytics must never interfere with booking, texting, or navigation.
    }
  }

  const buttons = [
    ['a.book', 'booking_click'],
    ['a.text-mobile', 'sms_click'],
    ['a.address', 'directions_click'],
    ['a[href^="https://www.instagram.com/"]', 'instagram_click'],
    ['a[href^="https://www.tiktok.com/"]', 'tiktok_click'],
    ['a[href^="https://www.facebook.com/"]', 'facebook_click'],
  ];

  for (const [selector, eventName] of buttons) {
    document.querySelectorAll(selector).forEach((button) => {
      // Native click also covers keyboard activation and clicks on child icons.
      button.addEventListener('click', () => track(eventName));
    });
  }

  const phoneDetails = document.querySelector('details.text-desktop');
  if (phoneDetails) {
    phoneDetails.addEventListener('toggle', () => {
      // Count reveals, not clicks that hide the number again.
      if (phoneDetails.open) track('phone_number_reveal');
    });
  }
})();
