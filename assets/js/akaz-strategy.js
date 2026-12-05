const akazCurrency = new Intl.NumberFormat('fr-FR', {style: 'currency', currency: 'EUR'});
const akazNumber = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 1});

const akazCalculations = {
  investment({meta, google, cpl, qualified, conversion}) {
    const monthly = meta + google;
    const leads = meta / cpl;
    const qualifiedLeads = leads * qualified / 100;
    const clients = qualifiedLeads * conversion / 100;
    return {
      monthly: akazCurrency.format(monthly),
      quarter: akazCurrency.format(monthly * 3),
      leads: akazNumber.format(leads),
      qualifiedLeads: akazNumber.format(qualifiedLeads),
      clients: akazNumber.format(clients),
      cac: clients > 0 ? akazCurrency.format(meta / clients) : 'Non disponible'
    };
  },
  profit({quotes, pending, recovered, average, margin}) {
    const shipments = quotes * pending / 100 * recovered / 100;
    const revenue = shipments * average;
    return {
      shipments: akazNumber.format(shipments),
      revenue: akazCurrency.format(revenue),
      annual: akazCurrency.format(revenue * 12),
      contribution: akazCurrency.format(revenue * margin / 100)
    };
  }
};

document.querySelectorAll('[data-akaz-calculator]').forEach(form => {
  const inputs = [...form.querySelectorAll('input[type="number"]')];
  const outputs = [...form.querySelectorAll('output')];

  function update() {
    const valid = inputs.every(input => input.validity.valid);
    const values = Object.fromEntries(inputs.map(input => [input.name, input.valueAsNumber]));
    const results = valid ? akazCalculations[form.dataset.akazCalculator](values) : {};
    outputs.forEach(output => {
      output.value = results[output.name] ?? 'Non disponible';
    });
  }

  form.addEventListener('input', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  form.addEventListener('submit', event => event.preventDefault());
  update();
});

document.querySelectorAll('[data-akaz-crm]').forEach(form => {
  const fields = form.elements;
  const scenarios = {
    account: [{day: 0, message: 'Bienvenue'}, {day: 3, message: 'Première expédition'}],
    quote: [{day: 1, message: 'Relance devis J+1'}, {day: 3, message: 'Accompagnement commercial J+3'}],
    delivery: [{day: 3, message: 'Satisfaction après livraison'}, {day: 15, message: 'Fidélisation'}],
    inactive: [{day: 60, message: 'Réactivation'}]
  };

  function update() {
    if (!fields.days.validity.valid) {
      fields.decision.value = 'Renseignez le nombre de jours depuis l’événement.';
      return;
    }
    const sequence = scenarios[fields.event.value];
    const current = sequence.findLast(step => fields.days.valueAsNumber >= step.day);
    if (fields.closed.checked || fields.unsubscribed.checked || !fields.consent.checked) {
      fields.decision.value = 'Email non éligible · Vérifiez le statut et le consentement.';
    } else if (current) {
      fields.decision.value = `Email éligible · ${current.message} · ${fields.destination.value}`;
    } else {
      fields.decision.value = `En attente · Le premier message est prévu à J+${sequence[0].day}.`;
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
  });
  form.addEventListener('reset', () => requestAnimationFrame(update));
  update();
});
