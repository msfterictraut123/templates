const phone='254118375064';
const order='Hi Egalacious, I would like to buy the HANGER HTML/CSS/JavaScript source package for one website (KSh 2,500 locally or $19 internationally). Please send the payment instructions. I understand the ZIP is sent after you confirm payment.';
document.querySelectorAll('[data-order]').forEach(a=>a.href=`https://wa.me/${phone}?text=${encodeURIComponent(order)}`);
document.querySelectorAll('[data-walkthrough]').forEach(a=>a.href=`https://wa.me/${phone}?text=${encodeURIComponent('Hi Egalacious, I would like a guided interactive demo of HANGER before buying the template.')}`);
