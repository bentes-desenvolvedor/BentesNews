const buttons = document.querySelectorAll('a[href="#pacotes"]');
buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Link de pagamento será configurado com sua conta PayPal ou Stripe. Substitua os botões pelo link real.');
    });
});
