const metrics = [
  { label: 'Receita hoje', value: 'R$ 12.450' },
  { label: 'Novos usuários', value: '138' },
  { label: 'Pedidos ativos', value: '47' },
  { label: 'Taxa de conversão', value: '6,4%' }
];

const orders = [
  { id: '#8911', customer: 'Ana Lima', status: 'aprovado', total: 890 },
  { id: '#8912', customer: 'João Cruz', status: 'pendente', total: 220 },
  { id: '#8913', customer: 'Marta Reis', status: 'cancelado', total: 125 },
  { id: '#8914', customer: 'Carlos Silva', status: 'aprovado', total: 1320 },
  { id: '#8915', customer: 'Bianca Torres', status: 'pendente', total: 450 }
];

const revenue = [65, 72, 58, 80, 90, 98, 86, 104, 112, 122, 118, 135];
const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

function renderMetrics() {
  const wrapper = document.getElementById('metrics');
  wrapper.innerHTML = metrics
    .map((item) => `<article class="card"><p>${item.label}</p><strong>${item.value}</strong></article>`)
    .join('');
}

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderOrders(filtered = orders) {
  const body = document.getElementById('orders-table');
  body.innerHTML = filtered
    .map(
      (order) => `
      <tr>
        <td>${order.id}</td>
        <td>${order.customer}</td>
        <td><span class="status ${order.status}">${order.status}</span></td>
        <td>${formatCurrency(order.total)}</td>
      </tr>`
    )
    .join('');
  document.getElementById('orders-count').textContent = `${filtered.length} registros`;
}

function drawChart() {
  const canvas = document.getElementById('revenueChart');
  const ctx = canvas.getContext('2d');

  const padding = 36;
  const chartW = canvas.width - padding * 2;
  const chartH = canvas.height - padding * 2;
  const max = Math.max(...revenue) + 10;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#d7e0f6';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i += 1) {
    const y = padding + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(padding + chartW, y);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#3f6df5';

  revenue.forEach((value, idx) => {
    const x = padding + (chartW / (revenue.length - 1)) * idx;
    const y = padding + chartH - (value / max) * chartH;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.fillStyle = '#6d778f';
  ctx.font = '12px sans-serif';
  months.forEach((month, idx) => {
    const x = padding + (chartW / (months.length - 1)) * idx;
    ctx.fillText(month, x - 10, canvas.height - 10);
  });
}

function bindEvents() {
  document.getElementById('refresh').addEventListener('click', () => {
    const random = Math.floor(Math.random() * 50);
    metrics[1].value = String(120 + random);
    renderMetrics();
    drawChart();
  });

  document.getElementById('search').addEventListener('input', (event) => {
    const term = event.target.value.trim().toLowerCase();
    const filtered = orders.filter(
      (order) => order.customer.toLowerCase().includes(term) || order.id.toLowerCase().includes(term)
    );
    renderOrders(filtered);
  });

  document.querySelectorAll('.nav-item').forEach((item) => {
    item.addEventListener('click', () => {
      document.querySelector('.nav-item.active')?.classList.remove('active');
      item.classList.add('active');
      document.getElementById('section-title').textContent = item.textContent;
    });
  });
}

renderMetrics();
renderOrders();
drawChart();
bindEvents();
