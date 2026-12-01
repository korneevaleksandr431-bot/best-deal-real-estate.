/* Format checks only. They do not verify ownership or deliverability. */
globalThis.BestDealValidation = Object.freeze({
  isEmail(value) {
    const email = value.trim();
    if (email.length > 254 || /\s/.test(email)) return false;
    const parts = email.split('@');
    if (parts.length !== 2) return false;
    const [local, domain] = parts;
    if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
    if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local)) return false;
    const labels = domain.split('.');
    return labels.length >= 2 && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label)) && /^[a-z]{2,63}$/i.test(labels.at(-1));
  },
  isPhone(value) {
    const phone = value.trim();
    if (!/^\+[1-9][0-9 ()-]*$/.test(phone)) return false;
    let depth = 0;
    for (const char of phone) {
      if (char === '(' && ++depth > 1) return false;
      if (char === ')' && --depth < 0) return false;
    }
    if (depth !== 0 || /\(\s*\)/.test(phone)) return false;
    return /^\+[1-9]\d{7,14}$/.test(phone.replace(/[ ()-]/g, ''));
  }
});
