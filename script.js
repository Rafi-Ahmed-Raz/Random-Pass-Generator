const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const passwordOutput = document.getElementById('password-output');
const copyMsg = document.getElementById('copy-msg');

function generatePassword(length = 50) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

generateBtn.addEventListener('click', () => {
    const password = generatePassword(50);
    passwordOutput.value = password;
    copyMsg.textContent = '';
});

copyBtn.addEventListener('click', () => {
    if (!passwordOutput.value) return;
    passwordOutput.select();
    passwordOutput.setSelectionRange(0, 99999); // For mobile devices

    try {
        const successful = document.execCommand('copy');
        copyMsg.textContent = successful ? 'Copied to clipboard!' : 'Copy failed, try manually.';
    } catch {
        copyMsg.textContent = 'Copy failed, try manually.';
    }

    // Clear the message after 2 seconds
    setTimeout(() => {
        copyMsg.textContent = '';
    }, 2000);
});
