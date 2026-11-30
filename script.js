/**
 * INFOSTORE - SISTEMA DE GESTÃO
 * Arquivo JavaScript Externo (script.js)
 */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. GERENCIAMENTO DE TELAS (LOGIN <-> SISTEMA)
  // ============================================================
  const loginScreen = document.getElementById('login-screen');
  const appScreen = document.getElementById('app-screen');
  const loginForm = document.getElementById('login-form');
  const usernameInput = document.getElementById('username-input');
  const passwordInput = document.getElementById('password-input');
  const btnLogin = document.getElementById('btn-login');
  const forgotPasswordBtn = document.getElementById('forgot-password-link');
  const logoutBtn = document.getElementById('logout-btn');
  const themeToggle = document.getElementById('theme-toggle');

  // Alternar para tela principal (Dashboard)
  function showApp() {
    loginScreen.classList.remove('active');
    appScreen.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Alternar para tela de Login
  function showLogin() {
    appScreen.classList.remove('active');
    loginScreen.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Envio do formulário de login
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const user = usernameInput.value.trim();
      const pass = passwordInput.value.trim();

      if (!user) {
        showToast('Por favor, informe seu usuário.');
        usernameInput.focus();
        return;
      }

      if (!pass) {
        showToast('Por favor, digite sua senha.');
        passwordInput.focus();
        return;
      }

      // Efeito de carregamento no botão
      const originalText = btnLogin.innerHTML;
      btnLogin.innerHTML = '<span>Entrando...</span>';
      btnLogin.style.opacity = '0.8';

      setTimeout(() => {
        btnLogin.innerHTML = originalText;
        btnLogin.style.opacity = '1';
        showToast(`Bem-vindo ao InfoStore, ${user}!`);
        showApp();
      }, 500);
    });
  }

  // Botão Sair da Sidebar
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      showToast('Sessão encerrada com sucesso.');
      showLogin();
      closeSidebar();
    });
  }

  // Botão de alternância rápida no topo (atalho para testes)
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      showLogin();
      showToast('Retornou à tela de login');
    });
  }

  // Esqueceu sua senha?
  if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', () => {
      showToast('Um link de recuperação foi enviado para o seu e-mail cadastrado.');
    });
  }


  // ============================================================
  // 2. MOSTRAR / OCULTAR SENHA (EYE TOGGLE)
  // ============================================================
  const togglePasswordBtn = document.getElementById('toggle-password-btn');
  const eyeIcon = document.getElementById('eye-icon');
  const eyeOffIcon = document.getElementById('eye-off-icon');

  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';

      if (isPassword) {
        eyeIcon.classList.add('hidden');
        eyeOffIcon.classList.remove('hidden');
      } else {
        eyeIcon.classList.remove('hidden');
        eyeOffIcon.classList.add('hidden');
      }
    });
  }


  // ============================================================
  // 3. MENU LATERAL / SIDEBAR RESPONSIVO
  // ============================================================
  const appSidebar = document.getElementById('app-sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');

  function openSidebar() {
    appSidebar.classList.add('open');
    sidebarBackdrop.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    appSidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', openSidebar);
  }

  if (closeSidebarBtn) {
    closeSidebarBtn.addEventListener('click', closeSidebar);
  }

  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener('click', closeSidebar);
  }

  // Fechar menu com a tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && appSidebar.classList.contains('open')) {
      closeSidebar();
    }
  });


  // ============================================================
  // 4. NAVEGAÇÃO ENTRE ABAS DO SISTEMA
  // ============================================================
  const navItems = document.querySelectorAll('.nav-item[data-target]');
  const contentSections = document.querySelectorAll('.content-section');
  const currentPageTitle = document.getElementById('current-page-title');

  window.appNavigation = {
    switchTab: (targetId) => {
      // Atualizar classe ativa nos botões da barra lateral
      navItems.forEach(item => {
        if (item.getAttribute('data-target') === targetId) {
          item.classList.add('active');
          const titleText = item.querySelector('span')?.innerText;
          if (titleText && currentPageTitle) {
            currentPageTitle.innerText = titleText;
          }
        } else {
          item.classList.remove('active');
        }
      });

      // Atualizar seção exibida
      contentSections.forEach(section => {
        if (section.id === targetId) {
          section.classList.add('active');
        } else {
          section.classList.remove('active');
        }
      });

      // Fechar sidebar em dispositivos móveis
      if (window.innerWidth <= 768) {
        closeSidebar();
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      if (target) {
        window.appNavigation.switchTab(target);
      }
    });
  });


  // ============================================================
  // 5. GRÁFICO INTERATIVO DE VENDAS (SVG)
  // ============================================================
  const chartPointsGroup = document.getElementById('chart-points');
  const chartTooltip = document.getElementById('chart-tooltip');
  const chartContainer = document.getElementById('sales-chart-container');

  // Dados dos 12 meses
  const salesData = [
    { month: 'Janeiro', revenue: 'R$ 3.420', x: 20, y: 150 },
    { month: 'Fevereiro', revenue: 'R$ 4.100', x: 70, y: 128 },
    { month: 'Março', revenue: 'R$ 3.850', x: 120, y: 142 },
    { month: 'Abril', revenue: 'R$ 4.600', x: 170, y: 118 },
    { month: 'Maio', revenue: 'R$ 4.050', x: 220, y: 135 },
    { month: 'Junho', revenue: 'R$ 5.120', x: 270, y: 110 },
    { month: 'Julho', revenue: 'R$ 4.400', x: 320, y: 126 },
    { month: 'Agosto', revenue: 'R$ 6.350', x: 370, y: 88 },
    { month: 'Setembro', revenue: 'R$ 5.700', x: 420, y: 102 },
    { month: 'Outubro', revenue: 'R$ 7.150', x: 470, y: 74 },
    { month: 'Novembro', revenue: 'R$ 6.400', x: 520, y: 90 },
    { month: 'Dezembro', revenue: 'R$ 8.400', x: 570, y: 55 }
  ];

  if (chartPointsGroup && chartTooltip && chartContainer) {
    // Inserir círculos interativos no SVG
    salesData.forEach((point) => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', point.x);
      circle.setAttribute('cy', point.y);
      circle.setAttribute('r', '4.5');

      // Eventos de Hover
      circle.addEventListener('mouseenter', () => {
        chartTooltip.innerHTML = `<strong>${point.month}:</strong> ${point.revenue}`;
        chartTooltip.style.opacity = '1';

        // Calcular posição proporcional no container
        const containerRect = chartContainer.getBoundingClientRect();
        const posX = (point.x / 600) * containerRect.width;
        const posY = (point.y / 180) * containerRect.height;

        chartTooltip.style.left = `${posX}px`;
        chartTooltip.style.top = `${posY}px`;
      });

      circle.addEventListener('mouseleave', () => {
        chartTooltip.style.opacity = '0';
      });

      chartPointsGroup.appendChild(circle);
    });
  }


  // ============================================================
  // 6. FILTRO DE BUSCA EM TABELAS
  // ============================================================
  function setupTableFilter(inputId, tableId, onFilterChange) {
    const input = document.getElementById(inputId);
    const table = document.getElementById(tableId);

    if (!input || !table) return;

    input.addEventListener('input', () => {
      const filterText = input.value.toLowerCase().trim();
      const rows = table.querySelectorAll('tbody tr');

      rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(filterText) ? '' : 'none';
      });

      if (typeof onFilterChange === 'function') {
        onFilterChange();
      }
    });
  }

  setupTableFilter('filter-clientes', 'clientes-table');
  setupTableFilter('filter-produtos', 'produtos-table', updateProdutosSummary);
  setupTableFilter('filter-fornecedores', 'fornecedores-table');
  setupTableFilter('filter-vendas', 'vendas-table');


  // ============================================================
  // 6.1. CÁLCULO DE ESTOQUE, LUCRO (+50%) E TOTAL DE PRODUTOS
  // ============================================================
  const PROFIT_MARGIN_MULTIPLIER = 1.5; // Custo + 50% de lucro
  const DEFAULT_PRODUCT_IMAGE = 'produtos/produto-padrao.svg';

  function formatBRL(value) {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  }

  function getStockBadgeClass(qty) {
    if (qty <= 0) return 'stock-critical';
    if (qty <= 10) return 'stock-danger';
    if (qty <= 25) return 'stock-warning';
    return 'stock-safe';
  }

  function updateProdutosSummary() {
    const produtosTable = document.getElementById('produtos-table');
    if (!produtosTable) return;

    const allRows = Array.from(produtosTable.querySelectorAll('tbody tr'));
    let totalUnidades = 0;
    let totalCusto = 0;
    let totalVenda = 0;

    allRows.forEach((row) => {
      if (row.style.display === 'none') return;

      const custo = parseFloat(row.dataset.custo) || 0;
      const estoque = parseInt(row.dataset.estoque, 10) || 0;
      const precoVenda = custo * PROFIT_MARGIN_MULTIPLIER;

      totalUnidades += estoque;
      totalCusto += custo * estoque;
      totalVenda += precoVenda * estoque;
    });

    const totalLucro = totalVenda - totalCusto;

    const elUnidades = document.getElementById('summary-total-unidades');
    const elCusto = document.getElementById('summary-total-custo');
    const elLucro = document.getElementById('summary-total-lucro');
    const elEstoque = document.getElementById('summary-total-estoque');
    const elDashboardCount = document.getElementById('dashboard-produtos-count');

    if (elUnidades) elUnidades.innerText = `${totalUnidades} un`;
    if (elCusto) elCusto.innerText = formatBRL(totalCusto);
    if (elLucro) elLucro.innerText = formatBRL(totalLucro);
    if (elEstoque) elEstoque.innerText = formatBRL(totalVenda);
    if (elDashboardCount) elDashboardCount.innerText = String(allRows.length);
  }

  function createProdutoRow({ nome, categoria, custo, estoque, imagemSrc }) {
    const precoVenda = custo * PROFIT_MARGIN_MULTIPLIER;
    const totalItem = precoVenda * estoque;
    const isAtivo = estoque > 0;

    const tr = document.createElement('tr');
    tr.dataset.custo = String(custo);
    tr.dataset.estoque = String(estoque);

    // Coluna Produto (Imagem + Nome)
    const tdProduto = document.createElement('td');
    const productCell = document.createElement('div');
    productCell.className = 'product-cell';

    const img = document.createElement('img');
    img.src = imagemSrc || DEFAULT_PRODUCT_IMAGE;
    img.alt = nome;
    img.className = 'product-thumb';

    const spanNome = document.createElement('span');
    spanNome.className = 'font-medium';
    spanNome.innerText = nome;

    productCell.appendChild(img);
    productCell.appendChild(spanNome);
    tdProduto.appendChild(productCell);

    // Coluna Categoria
    const tdCategoria = document.createElement('td');
    tdCategoria.className = 'text-secondary';
    tdCategoria.innerText = categoria;

    // Coluna Custo
    const tdCusto = document.createElement('td');
    tdCusto.className = 'text-secondary';
    tdCusto.innerText = formatBRL(custo);

    // Coluna Preço (+50%)
    const tdPreco = document.createElement('td');
    tdPreco.className = 'font-medium';
    tdPreco.innerText = formatBRL(precoVenda);

    // Coluna Estoque
    const tdEstoque = document.createElement('td');
    const spanEstoque = document.createElement('span');
    spanEstoque.className = `stock-pill ${getStockBadgeClass(estoque)}`;
    spanEstoque.innerText = `${estoque} un`;
    tdEstoque.appendChild(spanEstoque);

    // Coluna Valor em Estoque
    const tdTotal = document.createElement('td');
    tdTotal.className = 'font-medium text-primary-val';
    tdTotal.innerText = formatBRL(totalItem);

    // Coluna Status
    const tdStatus = document.createElement('td');
    const spanStatus = document.createElement('span');
    spanStatus.className = `status-badge ${isAtivo ? 'badge-active' : 'badge-inactive'}`;
    spanStatus.innerText = isAtivo ? 'Ativo' : 'Inativo';
    tdStatus.appendChild(spanStatus);

    tr.appendChild(tdProduto);
    tr.appendChild(tdCategoria);
    tr.appendChild(tdCusto);
    tr.appendChild(tdPreco);
    tr.appendChild(tdEstoque);
    tr.appendChild(tdTotal);
    tr.appendChild(tdStatus);

    return tr;
  }

  updateProdutosSummary();


  // ============================================================
  // 7. MODAL DE CADASTRO
  // ============================================================
  const modal = document.getElementById('app-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalGenericFields = document.getElementById('modal-generic-fields');
  const modalProdutoFields = document.getElementById('modal-produto-fields');
  const modalVendaFields = document.getElementById('modal-venda-fields');
  const modalInputName = document.getElementById('modal-input-name');
  const modalInputDetail = document.getElementById('modal-input-detail');

  // Campos específicos do cadastro de produto
  const produtoImagemInput = document.getElementById('produto-imagem-input');
  const produtoImagemPreview = document.getElementById('produto-imagem-preview');
  const produtoNomeInput = document.getElementById('produto-nome-input');
  const produtoCategoriaInput = document.getElementById('produto-categoria-input');
  const produtoCustoInput = document.getElementById('produto-custo-input');
  const produtoEstoqueInput = document.getElementById('produto-estoque-input');
  const produtoPrecoCalculado = document.getElementById('produto-preco-calculado');
  const produtoLucroCalculado = document.getElementById('produto-lucro-calculado');
  const produtoTotalCalculado = document.getElementById('produto-total-calculado');

  // Campos específicos do registro de venda
  const vendaClienteInput = document.getElementById('venda-cliente-input');
  const vendaClientesDatalist = document.getElementById('venda-clientes-datalist');
  const vendaProdutosLista = document.getElementById('venda-produtos-lista');
  const vendaPagamentoInput = document.getElementById('venda-pagamento-input');
  const vendaItensResumo = document.getElementById('venda-itens-resumo');
  const vendaPagamentoResumo = document.getElementById('venda-pagamento-resumo');
  const vendaTotalCalculado = document.getElementById('venda-total-calculado');

  let currentModalType = 'cliente';
  let selectedProdutoImageSrc = DEFAULT_PRODUCT_IMAGE;
  let nextVendaNumber = 1053;

  function formatTodayBR() {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  function populateVendaClientesDatalist() {
    if (!vendaClientesDatalist) return;
    vendaClientesDatalist.innerHTML = '';

    const clientRows = document.querySelectorAll('#clientes-table tbody tr');
    clientRows.forEach((row) => {
      const nameCell = row.querySelector('td:first-child');
      if (!nameCell) return;
      const option = document.createElement('option');
      option.value = nameCell.innerText.trim();
      vendaClientesDatalist.appendChild(option);
    });
  }

  function updateVendaPreviewCalc() {
    if (!vendaProdutosLista) return;

    const options = vendaProdutosLista.querySelectorAll('.sale-product-option');
    let totalUnits = 0;
    let totalValue = 0;

    options.forEach((optionEl) => {
      const checkbox = optionEl.querySelector('.sale-product-check');
      const qtyInput = optionEl.querySelector('.sale-product-qty');
      if (!checkbox || !qtyInput) return;

      const isChecked = checkbox.checked;
      optionEl.classList.toggle('selected', isChecked);
      qtyInput.disabled = !isChecked;

      if (!isChecked) return;

      const maxStock = parseInt(optionEl.dataset.estoque, 10) || 0;
      let qty = parseInt(qtyInput.value, 10) || 1;
      if (qty < 1) qty = 1;
      if (qty > maxStock) qty = maxStock;
      qtyInput.value = String(qty);

      const unitPrice = parseFloat(optionEl.dataset.preco) || 0;
      totalUnits += qty;
      totalValue += unitPrice * qty;
    });

    if (vendaItensResumo) {
      vendaItensResumo.innerText = totalUnits === 1 ? '1 unidade' : `${totalUnits} unidades`;
    }
    if (vendaPagamentoResumo && vendaPagamentoInput) {
      vendaPagamentoResumo.innerText = vendaPagamentoInput.value;
    }
    if (vendaTotalCalculado) {
      vendaTotalCalculado.innerText = formatBRL(totalValue);
    }
  }

  function populateVendaProdutosList() {
    if (!vendaProdutosLista) return;
    vendaProdutosLista.innerHTML = '';

    const productRows = document.querySelectorAll('#produtos-table tbody tr');
    if (productRows.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'sale-empty-msg';
      empty.innerText = 'Nenhum produto cadastrado no estoque.';
      vendaProdutosLista.appendChild(empty);
      updateVendaPreviewCalc();
      return;
    }

    productRows.forEach((row, index) => {
      const nomeEl = row.querySelector('.product-cell span');
      const imgEl = row.querySelector('.product-thumb');
      const nome = nomeEl ? nomeEl.innerText.trim() : 'Produto';
      const imgSrc = imgEl ? imgEl.getAttribute('src') : DEFAULT_PRODUCT_IMAGE;
      const custo = parseFloat(row.dataset.custo) || 0;
      const estoque = parseInt(row.dataset.estoque, 10) || 0;
      const precoVenda = custo * PROFIT_MARGIN_MULTIPLIER;
      const hasStock = estoque > 0;

      const optionEl = document.createElement('label');
      optionEl.className = `sale-product-option${hasStock ? '' : ' out-of-stock'}`;
      optionEl.dataset.rowIndex = String(index);
      optionEl.dataset.nome = nome;
      optionEl.dataset.preco = String(precoVenda);
      optionEl.dataset.estoque = String(estoque);

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'sale-product-check';
      checkbox.disabled = !hasStock;
      checkbox.addEventListener('change', updateVendaPreviewCalc);

      const thumb = document.createElement('img');
      thumb.src = imgSrc || DEFAULT_PRODUCT_IMAGE;
      thumb.alt = nome;
      thumb.className = 'sale-product-thumb';

      const info = document.createElement('div');
      info.className = 'sale-product-info';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'sale-product-name';
      nameSpan.innerText = nome;

      const metaSpan = document.createElement('span');
      metaSpan.className = 'sale-product-meta';
      metaSpan.innerText = hasStock
        ? `${formatBRL(precoVenda)} • ${estoque} un em estoque`
        : `${formatBRL(precoVenda)} • Sem estoque`;

      info.appendChild(nameSpan);
      info.appendChild(metaSpan);

      const qtyInput = document.createElement('input');
      qtyInput.type = 'number';
      qtyInput.className = 'sale-product-qty';
      qtyInput.min = '1';
      qtyInput.max = String(Math.max(1, estoque));
      qtyInput.value = '1';
      qtyInput.disabled = true;
      qtyInput.title = 'Quantidade vendida';
      qtyInput.addEventListener('input', updateVendaPreviewCalc);
      qtyInput.addEventListener('click', (e) => e.stopPropagation());

      optionEl.appendChild(checkbox);
      optionEl.appendChild(thumb);
      optionEl.appendChild(info);
      optionEl.appendChild(qtyInput);

      vendaProdutosLista.appendChild(optionEl);
    });

    updateVendaPreviewCalc();
  }

  function deductProductStock(row, qtySold) {
    const custo = parseFloat(row.dataset.custo) || 0;
    const currentStock = parseInt(row.dataset.estoque, 10) || 0;
    const newStock = Math.max(0, currentStock - qtySold);
    const precoVenda = custo * PROFIT_MARGIN_MULTIPLIER;

    row.dataset.estoque = String(newStock);

    const stockPill = row.querySelector('.stock-pill');
    if (stockPill) {
      stockPill.className = `stock-pill ${getStockBadgeClass(newStock)}`;
      stockPill.innerText = `${newStock} un`;
    }

    const totalCell = row.querySelector('td:nth-child(6)');
    if (totalCell) {
      totalCell.innerText = formatBRL(precoVenda * newStock);
    }

    const statusBadge = row.querySelector('.status-badge');
    if (statusBadge) {
      const active = newStock > 0;
      statusBadge.className = `status-badge ${active ? 'badge-active' : 'badge-inactive'}`;
      statusBadge.innerText = active ? 'Ativo' : 'Inativo';
    }
  }

  function createVendaRow({ pedido, cliente, produtosResumo, pagamento, data, valorTotal, isPendente }) {
    const tr = document.createElement('tr');

    const tdPedido = document.createElement('td');
    tdPedido.className = 'font-medium';
    tdPedido.innerText = pedido;

    const tdCliente = document.createElement('td');
    tdCliente.innerText = cliente;

    const tdProdutos = document.createElement('td');
    tdProdutos.className = 'text-secondary';
    tdProdutos.innerText = produtosResumo;

    const tdPagamento = document.createElement('td');
    const spanPagamento = document.createElement('span');
    spanPagamento.className = 'payment-badge';
    spanPagamento.innerText = pagamento;
    tdPagamento.appendChild(spanPagamento);

    const tdData = document.createElement('td');
    tdData.className = 'text-secondary';
    tdData.innerText = data;

    const tdValor = document.createElement('td');
    tdValor.className = 'font-medium';
    tdValor.innerText = formatBRL(valorTotal);

    const tdStatus = document.createElement('td');
    const spanStatus = document.createElement('span');
    spanStatus.className = `status-badge ${isPendente ? 'badge-pending' : 'badge-completed'}`;
    spanStatus.innerText = isPendente ? 'Pendente' : 'Concluída';
    tdStatus.appendChild(spanStatus);

    tr.appendChild(tdPedido);
    tr.appendChild(tdCliente);
    tr.appendChild(tdProdutos);
    tr.appendChild(tdPagamento);
    tr.appendChild(tdData);
    tr.appendChild(tdValor);
    tr.appendChild(tdStatus);

    return tr;
  }

  function prependDashboardSale({ cliente, data, valorTotal, isPendente }) {
    const salesList = document.getElementById('dashboard-vendas-list');
    const vendasCountEl = document.getElementById('dashboard-vendas-count');
    const vendasTableRows = document.querySelectorAll('#vendas-table tbody tr');

    if (vendasCountEl) {
      vendasCountEl.innerText = String(vendasTableRows.length);
    }

    if (!salesList) return;

    const saleItem = document.createElement('div');
    saleItem.className = 'sale-item';

    const saleInfo = document.createElement('div');
    saleInfo.className = 'sale-info';

    const spanCustomer = document.createElement('span');
    spanCustomer.className = 'sale-customer';
    spanCustomer.innerText = cliente;

    const spanDate = document.createElement('span');
    spanDate.className = 'sale-date';
    spanDate.innerText = data;

    saleInfo.appendChild(spanCustomer);
    saleInfo.appendChild(spanDate);

    const saleMeta = document.createElement('div');
    saleMeta.className = 'sale-meta';

    const spanAmount = document.createElement('span');
    spanAmount.className = 'sale-amount';
    spanAmount.innerText = formatBRL(valorTotal);

    const spanStatus = document.createElement('span');
    spanStatus.className = `status-badge ${isPendente ? 'badge-pending' : 'badge-completed'}`;
    spanStatus.innerText = isPendente ? 'Pendente' : 'Concluída';

    saleMeta.appendChild(spanAmount);
    saleMeta.appendChild(spanStatus);

    saleItem.appendChild(saleInfo);
    saleItem.appendChild(saleMeta);

    salesList.prepend(saleItem);
  }

  if (vendaPagamentoInput) {
    vendaPagamentoInput.addEventListener('change', updateVendaPreviewCalc);
  }

  function updateProdutoPreviewCalc() {
    const custo = Math.max(0, parseFloat(produtoCustoInput?.value) || 0);
    const estoque = Math.max(0, parseInt(produtoEstoqueInput?.value, 10) || 0);
    const precoVenda = custo * PROFIT_MARGIN_MULTIPLIER;
    const lucroUnitario = precoVenda - custo;
    const totalItemEstoque = precoVenda * estoque;

    if (produtoPrecoCalculado) produtoPrecoCalculado.innerText = formatBRL(precoVenda);
    if (produtoLucroCalculado) produtoLucroCalculado.innerText = formatBRL(lucroUnitario);
    if (produtoTotalCalculado) produtoTotalCalculado.innerText = formatBRL(totalItemEstoque);
  }

  if (produtoCustoInput) {
    produtoCustoInput.addEventListener('input', updateProdutoPreviewCalc);
  }

  if (produtoEstoqueInput) {
    produtoEstoqueInput.addEventListener('input', updateProdutoPreviewCalc);
  }

  if (produtoImagemInput) {
    produtoImagemInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) {
        selectedProdutoImageSrc = DEFAULT_PRODUCT_IMAGE;
        if (produtoImagemPreview) produtoImagemPreview.src = DEFAULT_PRODUCT_IMAGE;
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        selectedProdutoImageSrc = event.target.result;
        if (produtoImagemPreview) produtoImagemPreview.src = selectedProdutoImageSrc;
      };
      reader.readAsDataURL(file);
    });
  }

  window.appModal = {
    open: (type) => {
      currentModalType = type || 'cliente';

      const titles = {
        cliente: 'Cadastrar Novo Cliente',
        produto: 'Cadastrar Novo Produto',
        fornecedor: 'Cadastrar Novo Fornecedor',
        venda: 'Registrar Nova Venda'
      };

      if (modalTitle) {
        modalTitle.innerText = titles[currentModalType] || 'Novo Registro';
      }

      if (currentModalType === 'produto') {
        if (modalGenericFields) modalGenericFields.classList.add('hidden');
        if (modalVendaFields) modalVendaFields.classList.add('hidden');
        if (modalProdutoFields) modalProdutoFields.classList.remove('hidden');

        if (produtoNomeInput) produtoNomeInput.value = '';
        if (produtoCategoriaInput) produtoCategoriaInput.value = 'Processadores';
        if (produtoCustoInput) produtoCustoInput.value = '';
        if (produtoEstoqueInput) produtoEstoqueInput.value = '1';
        if (produtoImagemInput) produtoImagemInput.value = '';
        selectedProdutoImageSrc = DEFAULT_PRODUCT_IMAGE;
        if (produtoImagemPreview) produtoImagemPreview.src = DEFAULT_PRODUCT_IMAGE;
        updateProdutoPreviewCalc();

        modal.classList.add('show');
        if (produtoNomeInput) produtoNomeInput.focus();
      } else if (currentModalType === 'venda') {
        if (modalGenericFields) modalGenericFields.classList.add('hidden');
        if (modalProdutoFields) modalProdutoFields.classList.add('hidden');
        if (modalVendaFields) modalVendaFields.classList.remove('hidden');

        if (vendaClienteInput) vendaClienteInput.value = '';
        if (vendaPagamentoInput) vendaPagamentoInput.value = 'PIX';
        populateVendaClientesDatalist();
        populateVendaProdutosList();

        modal.classList.add('show');
        if (vendaClienteInput) vendaClienteInput.focus();
      } else {
        if (modalProdutoFields) modalProdutoFields.classList.add('hidden');
        if (modalVendaFields) modalVendaFields.classList.add('hidden');
        if (modalGenericFields) modalGenericFields.classList.remove('hidden');

        if (modalInputName) modalInputName.value = '';
        if (modalInputDetail) modalInputDetail.value = '';

        modal.classList.add('show');
        if (modalInputName) modalInputName.focus();
      }
    },

    close: () => {
      modal.classList.remove('show');
    },

    save: () => {
      if (currentModalType === 'produto') {
        const nome = produtoNomeInput ? produtoNomeInput.value.trim() : '';
        const categoria = produtoCategoriaInput ? produtoCategoriaInput.value : 'Outros';
        const custo = parseFloat(produtoCustoInput?.value);
        const estoque = parseInt(produtoEstoqueInput?.value, 10);

        if (!nome) {
          showToast('Por favor, informe o nome do produto.');
          if (produtoNomeInput) produtoNomeInput.focus();
          return;
        }

        if (isNaN(custo) || custo <= 0) {
          showToast('Informe um custo válido maior que zero.');
          if (produtoCustoInput) produtoCustoInput.focus();
          return;
        }

        const estoqueValido = isNaN(estoque) || estoque < 0 ? 0 : estoque;
        const tbody = document.querySelector('#produtos-table tbody');

        if (tbody) {
          const newRow = createProdutoRow({
            nome,
            categoria,
            custo,
            estoque: estoqueValido,
            imagemSrc: selectedProdutoImageSrc
          });
          tbody.appendChild(newRow);
          updateProdutosSummary();
        }

        showToast(`Produto "${nome}" cadastrado com 50% de lucro!`);
        window.appModal.close();
        return;
      }

      if (currentModalType === 'venda') {
        const cliente = vendaClienteInput ? vendaClienteInput.value.trim() : '';
        if (!cliente) {
          showToast('Por favor, informe o nome do cliente.');
          if (vendaClienteInput) vendaClienteInput.focus();
          return;
        }

        const selectedItems = [];
        const options = vendaProdutosLista ? vendaProdutosLista.querySelectorAll('.sale-product-option') : [];
        const productRows = document.querySelectorAll('#produtos-table tbody tr');

        options.forEach((optionEl) => {
          const checkbox = optionEl.querySelector('.sale-product-check');
          const qtyInput = optionEl.querySelector('.sale-product-qty');
          if (!checkbox || !checkbox.checked || !qtyInput) return;

          const rowIndex = parseInt(optionEl.dataset.rowIndex, 10);
          const maxStock = parseInt(optionEl.dataset.estoque, 10) || 0;
          const qty = Math.min(maxStock, Math.max(1, parseInt(qtyInput.value, 10) || 1));
          const preco = parseFloat(optionEl.dataset.preco) || 0;

          selectedItems.push({
            row: productRows[rowIndex],
            nome: optionEl.dataset.nome || 'Produto',
            qty,
            subtotal: preco * qty
          });
        });

        if (selectedItems.length === 0) {
          showToast('Selecione pelo menos 1 produto em estoque.');
          return;
        }

        const pagamento = vendaPagamentoInput ? vendaPagamentoInput.value : 'PIX';
        const isPendente = pagamento === 'Boleto Bancário';
        const valorTotal = selectedItems.reduce((acc, item) => acc + item.subtotal, 0);
        const produtosResumo = selectedItems.map((item) => `${item.nome} (${item.qty}x)`).join(', ');
        const pedido = `#VD-${nextVendaNumber++}`;
        const data = formatTodayBR();

        selectedItems.forEach((item) => {
          if (item.row) {
            deductProductStock(item.row, item.qty);
          }
        });
        updateProdutosSummary();

        const vendasTbody = document.querySelector('#vendas-table tbody');
        if (vendasTbody) {
          const newVendaRow = createVendaRow({
            pedido,
            cliente,
            produtosResumo,
            pagamento,
            data,
            valorTotal,
            isPendente
          });
          vendasTbody.prepend(newVendaRow);
        }

        prependDashboardSale({
          cliente,
          data,
          valorTotal,
          isPendente
        });

        showToast(`Venda ${pedido} para ${cliente} registrada (${formatBRL(valorTotal)})!`);
        window.appModal.close();
        return;
      }

      const name = modalInputName ? modalInputName.value.trim() : '';
      if (!name) {
        showToast('Por favor, informe a identificação/nome.');
        return;
      }

      showToast(`Item "${name}" salvo com sucesso!`);
      window.appModal.close();
    }
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', window.appModal.close);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        window.appModal.close();
      }
    });
  }


  // ============================================================
  // 8. SISTEMA DE TOAST / NOTIFICAÇÃO FLUTUANTE
  // ============================================================
  let toastTimeout;
  window.showToast = function(message, duration = 3000) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    if (!toast || !toastMessage) return;

    toastMessage.innerText = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  };

});
