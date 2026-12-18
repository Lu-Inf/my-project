const demoKey = 'logiflow-demo-v1';
const demoStates = ['Pending', 'Packed', 'In transit', 'Delivered'];
function demoRead() {
  return JSON.parse(localStorage.getItem(demoKey)) ?? structuredClone(demoSeed);
}
function demoRoute({origin, destination, strategy}) {
  const route = demoRoutes[[origin, destination, strategy].join('|')];
  return route ?? {error: 'Choose two different cities'};
}
function demoApply(data, action, form) {
  if (action === '/operation') {
    const nameFor = (rows, id) => rows.find(row => row.id === Number(id))?.name;
    const warehouse = nameFor(data.warehouses, form.warehouse);
    const target = nameFor(data.warehouses, form.target);
    const product = nameFor(data.products, form.product);
    const qty = Number(form.qty);
    if (!warehouse || !product || !Number.isSafeInteger(qty) || qty <= 0) throw Error('Enter a valid quantity and location.');
    const find = name => data.stock.find(row => row.warehouse === name && row.product === product);
    const add = (name, amount) => {
      let row = find(name);
      if (!row) {
        row = {warehouse: name, product, qty: 0};
        data.stock.push(row);
      }
      if (!Number.isSafeInteger(row.qty + amount)) throw Error('Quantity is too large.');
      row.qty += amount;
    };
    if (form.kind === 'transfer' && (!target || warehouse === target)) throw Error('Choose different warehouses.');
    if (form.kind === 'receive') add(warehouse, qty);
    else if (form.kind === 'dispatch' || form.kind === 'transfer') {
      const source = find(warehouse);
      if (!source || source.qty < qty) throw Error('Insufficient stock.');
      source.qty -= qty;
      if (form.kind === 'transfer') add(target, qty);
    } else throw Error('Unknown operation.');
    return `${form.kind}: ${qty} units of ${product}, ${warehouse}` + (form.kind === 'transfer' ? ` → ${target}` : '');
  }
  if (action === '/shipment') {
    const route = demoRoute(form);
    if (route.error) throw Error(route.error);
    const rates = {Road: 0.8, Air: 2.5};
    const rate = rates[form.mode];
    if (!Number.isFinite(rate)) throw Error('Choose a delivery type.');
    const id = (data.shipments[0]?.id ?? 0) + 1;
    data.shipments.unshift({id, origin: form.origin, destination: form.destination, mode: form.mode,
      ...route, status: demoStates[0], cost: Math.round(100 * route.km * rate) / 100});
    return `Shipment #${id} created`;
  }
  const shipment = data.shipments.find(s => action === '/advance/' + s.id);
  const next = shipment && demoStates[demoStates.indexOf(shipment.status) + 1];
  if (!next) throw Error('No further status is available.');
  shipment.status = next;
  return `Shipment #${shipment.id}: ${next}`;
}
async function demoRequest(url) {
  const [path, query] = url.split('?');
  if (path === '/api/status') return {ok: true, json: async () => demoRead()};
  if (path === '/api/route') return {ok: true, json: async () => demoRoute(Object.fromEntries(new URLSearchParams(query)))};
  throw Error('Unknown demo route.');
}
document.addEventListener('submit', event => {
  if (event.target.method !== 'post') return;
  event.preventDefault();
  const feedback = document.getElementById('feedback');
  try {
    const data = demoRead();
    const message = demoApply(data, event.target.getAttribute('action'), Object.fromEntries(new FormData(event.target)));
    data.events.unshift({message, created: new Date().toISOString().slice(0, 19).replace('T', ' ')});
    data.events = data.events.slice(0, 15);
    localStorage.setItem(demoKey, JSON.stringify(data));
    feedback.textContent = message;
    if (event.target.closest('#shipments')) document.activeElement.blur();
    sync();
  } catch (error) {
    feedback.textContent = error.message;
  }
  feedback.hidden = false;
});
window.addEventListener('storage', event => { if (event.key === demoKey) sync(); });
