const stripe = require('stripe')('sua_chave_secreta');
app.post('/api/pagamento', async (req, res) => {
  const { amount, token } = req.body;
  const payment = await stripe.charges.create({
    amount: amount * 100, // em centavos
    currency: 'brl',
    source: token,
    description: 'Aluguel CineStream'
  });
  res.json({ success: true, payment });
});
