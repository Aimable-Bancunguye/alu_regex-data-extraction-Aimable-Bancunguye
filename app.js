// Example: Extract data from HTML string
const html = document.body.innerHTML;

// 1️⃣ Email addresses
const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const emails = html.match(emailPattern);
console.log("Emails:", emails);

// 2️⃣ URLs
const urlPattern = /https?:\/\/[^\s/$.?#].[^\s]*/g;
const urls = html.match(urlPattern);
console.log("URLs:", urls);

// 3️⃣ Phone numbers
const phonePattern = /(\(\d{3}\)\s|\d{3}[-.])\d{3}[-.]\d{4}/g;
const phones = html.match(phonePattern);
console.log("Phones:", phones);

// 4️⃣ Credit card numbers
const ccPattern = /\b\d{4}[- ]\d{4}[- ]\d{4}[- ]\d{4}\b/g;
const creditCards = html.match(ccPattern);
console.log("Credit Cards:", creditCards);
