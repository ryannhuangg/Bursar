const CURRENCY_SYMBOLS = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    CAD: '$',
    AUD: '$',
    JPY: '¥',
    INR: '₹'
};

function getCurrencyCode() {
    return localStorage.getItem('currencyCode') || 'USD';
}

function getCurrencySymbol() {
    return CURRENCY_SYMBOLS[getCurrencyCode()] || '$';
}

function applyCurrencySymbolToStaticFields() {
    const symbol = getCurrencySymbol();
    document.querySelectorAll('.dollar-sign').forEach((el) => {
        el.textContent = symbol;
    });
}

async function syncCurrencyFromAccount() {
    try {
        const [currency, muted] = await Promise.all([
            window.electronAPI.getUserData('currency'),
            window.electronAPI.getUserData('soundsMuted')
        ]);
        if (currency?.success) {
            if (currency.value) localStorage.setItem('currencyCode', currency.value);
            else localStorage.removeItem('currencyCode');
        }
        if (muted?.success) localStorage.setItem('soundsMuted', muted.value === true ? 'true' : 'false');
    } catch (err) {
    }
    applyCurrencySymbolToStaticFields();
}

document.addEventListener('DOMContentLoaded', () => {
    applyCurrencySymbolToStaticFields();
    syncCurrencyFromAccount();
});
