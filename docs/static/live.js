const el = (id) => document.getElementById(id);
function node(tag, text = '', cls = '') {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function renderShip(s) {
  const a = node('article', '', 'shipment-card'),
    top = node('div', '', 'shipment-top');
  top.append(
    node(
      'h3',
      `LF-${String(s.id).padStart(4, '0')} · ${s.origin} → ${s.destination}`,
    ),
    node('span', s.status, 'pill ' + s.status.toLowerCase()),
  );
  a.append(
    top,
    node(
      'p',
      `${s.mode} delivery · ${s.km} km · ${s.hours} h · $${Number(s.cost).toFixed(2)}`,
    ),
    node('p', s.route),
  );
  const steps = node('div', '', 'steps'),
    states = ['Pending', 'Packed', 'In transit', 'Delivered'];
  states.forEach((v, i) =>
    steps.append(node('span', v, i <= states.indexOf(s.status) ? 'done' : '')),
  );
  a.append(steps);
  if (s.status !== 'Delivered') {
    const f = node('form');
    f.method = 'post';
    f.action = '/advance/' + s.id;
    f.append(node('button', 'Advance status →'));
    a.append(f);
  }
  return a;
}
async function sync() {
  try {
    const r = await demoRequest('/api/status', { cache: 'no-store' });
    if (!r.ok) throw Error();
    const d = await r.json(),
      total = d.stock.reduce((a, s) => a + s.qty, 0);
    for (const [id, v] of Object.entries({
      warehouseCount: d.warehouses.length,
      unitCount: total,
      shipmentCount: d.shipments.length,
      transitCount: d.shipments.filter(
        (s) => s.status.toLowerCase() === 'in transit',
      ).length,
    }))
      if (el(id)) el(id).textContent = v;
    if (el('distribution'))
      el('distribution').replaceChildren(
        ...d.warehouses.map((w) => {
          const q = d.stock
              .filter((s) => s.warehouse === w.name)
              .reduce((a, s) => a + s.qty, 0),
            row = node('div', '', 'bar-row'),
            head = node('div', w.name),
            track = node('div', '', 'track'),
            bar = node('i');
          head.append(node('b', q + ' units'));
          bar.style.width = (100 * q) / (total || 1) + '%';
          track.append(bar);
          row.append(head, track);
          return row;
        }),
      );
    if (el('stock'))
      el('stock').replaceChildren(
        ...d.stock.map((s) => {
          const tr = node('tr');
          tr.append(
            ...[s.warehouse, s.product, s.qty].map((v) => node('td', v)),
          );
          return tr;
        }),
      );
    if (el('events'))
      el('events').replaceChildren(
        ...(d.events.length
          ? d.events.map((e) => {
              const row = node('div', '', 'event'),
                body = node('div', e.message);
              body.append(node('small', e.created + ' UTC'));
              row.append(node('i'), body);
              return row;
            })
          : [
              node(
                'div',
                'No activity yet. New operations will appear here.',
                'empty',
              ),
            ]),
      );
    if (el('shipments') && !el('shipments').contains(document.activeElement))
      el('shipments').replaceChildren(
        ...(d.shipments.length
          ? d.shipments.map(renderShip)
          : [
              node(
                'div',
                'No shipments yet. Create a shipment to get started.',
                'empty',
              ),
            ]),
      );
    el('live').textContent = '● Browser demo';
  } catch (e) {
    el('live').textContent = 'Offline — retrying';
  }
}
sync();
setInterval(sync, 3000);
if (el('routeForm'))
  el('routeForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const r = await demoRequest(
          '/api/route?' + new URLSearchParams(new FormData(e.target)),
        ),
        d = await r.json();
      el('routeResult').textContent =
        d.error || `${d.route} | ${d.km} km | ${d.hours} hours`;
      const path = d.route ? d.route.split(' → ') : [];
      document
        .querySelectorAll('[data-city]')
        .forEach((n) =>
          n.classList.toggle('selected', path.includes(n.dataset.city)),
        );
      document.querySelectorAll('[data-a]').forEach((n) =>
        n.classList.toggle(
          'selected',
          path.some(
            (v, i) =>
              (v === n.dataset.a && path[i + 1] === n.dataset.b) ||
              (v === n.dataset.b && path[i + 1] === n.dataset.a),
          ),
        ),
      );
    } catch {
      el('routeResult').textContent = 'Connection error';
    }
  });
