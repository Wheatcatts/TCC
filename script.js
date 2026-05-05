// Dados dos quartos
const quartos = [
    { id: 'oceano', nome: 'Suíte Master Oceano', precoDiaria: 890, imagem: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=90', descricao: 'Ampla suíte com cama king size, TV 55" 4K, varanda privativa com vista panorâmica para o mar e banheiro de mármore com ducha.', capacidade: '2 pessoas', cama: 'King size' },
    { id: 'natureza', nome: 'Suíte Natureza', precoDiaria: 690, imagem: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=90', descricao: 'Suíte aconchegante com cama queen size, TV 50" 4K, varanda com jardim privativo e banheira de hidromassagem.', capacidade: '2 pessoas', cama: 'Queen size' },
    { id: 'premium', nome: 'Suíte Premium', precoDiaria: 1190, imagem: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=90', descricao: 'Suíte espaçosa com duas camas queen, TV 65" 4K, sala de estar separada e área de estar.', capacidade: '4 pessoas', cama: '2 Queen' },
    { id: 'presidencial', nome: 'Suíte Presidencial', precoDiaria: 2500, imagem: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=90', descricao: 'Acomodação de luxo com cama super king, TV 75" 8K, closet, sala de estar e vista panorâmica.', capacidade: '2 pessoas', cama: 'Super King' }
];

// Dados dos serviços
const servicos = [
    { icone: '🍳', nome: 'Café da manhã', descricao: 'Buffet completo das 6h às 10h com produtos regionais.', imagem: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=90' },
    { icone: '🌐', nome: 'Wi-Fi Premium', descricao: 'Conexão de alta velocidade em todas as áreas.', imagem: 'https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?w=800&q=90' },
    { icone: '🚗', nome: 'Estacionamento', descricao: 'Coberto e seguro com manobrista 24h.', imagem: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800&q=90' },
    { icone: '🔄', nome: 'Serviço de quarto', descricao: '24 horas por dia. Equipe dedicada.', imagem: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=90' }
];

const servicosIniciais = [...servicos];
let avaliacoes = [
    { nome: 'Dr. Ricardo Mendes', data: 'Mar 2026', estrelas: 5, comentario: 'Excelente hotel, com instalações impecáveis e atendimento de primeira.' },
    { nome: 'Julia Souza', data: 'Mar 2026', estrelas: 5, comentario: 'Gente, que lugar incrível! A vista é perfeita, amei tudo!' },
    { nome: 'Profa. Ana Beatriz', data: 'Fev 2026', estrelas: 5, comentario: 'Hospedagem excepcional. Funcionários extremamente corteses.' },
    { nome: 'Pedro Henrique', data: 'Fev 2026', estrelas: 5, comentario: 'Mano, hotel top demais! Voltando com certeza!' },
    { nome: 'Eng. Carlos Eduardo', data: 'Jan 2026', estrelas: 4, comentario: 'Ótima experiência. A estrutura do hotel é muito boa.' },
    { nome: 'Camila Fernandes', data: 'Jan 2026', estrelas: 4, comentario: 'Hotel muito bom, quarto limpo e confortável.' }
];

let carrinho = [], reservas = [];
let checkinDate = null, checkoutDate = null, diasEstadia = 0, avaliacaoAtual = 0, pagamentoSelecionado = null;
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

// ===== MÁSCARAS =====
function aplicarMascaraCPF(campo) {
    let valor = campo.value.replace(/\D/g, '');
    if (valor.length > 11) valor = valor.slice(0, 11);
    if (valor.length > 9) valor = valor.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    else if (valor.length > 6) valor = valor.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
    else if (valor.length > 3) valor = valor.replace(/(\d{3})(\d{1,3})/, '$1.$2');
    campo.value = valor;
}

function aplicarMascaraTelefone(campo) {
    let valor = campo.value.replace(/\D/g, '');
    if (valor.length > 11) valor = valor.slice(0, 11);
    if (valor.length > 10) valor = valor.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    else if (valor.length > 6) valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    else if (valor.length > 2) valor = valor.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    else if (valor.length > 0) valor = valor.replace(/^(\d*)/, '($1');
    campo.value = valor;
}

// ===== FUNÇÕES DE RENDERIZAÇÃO =====
function renderizarQuartos() {
    const gridQuartos = document.getElementById('gridQuartos');
    if (!gridQuartos) return;
    gridQuartos.innerHTML = quartos.map(q => {
        const precoTotal = diasEstadia > 0 ? q.precoDiaria * diasEstadia : q.precoDiaria;
        return `
            <div class="quarto-card">
                <div class="quarto-imagem" onclick="mostrarDetalhesQuarto('${q.id}')"><img src="${q.imagem}" alt="${q.nome}"></div>
                <h3 onclick="mostrarDetalhesQuarto('${q.id}')">${q.nome}</h3>
                <p onclick="mostrarDetalhesQuarto('${q.id}')">${q.descricao}</p>
                <div class="quarto-info"><span>👥 ${q.capacidade}</span><span>🛏️ ${q.cama}</span></div>
                <div class="quarto-preco">R$ ${q.precoDiaria} <small>/noite</small></div>
                ${diasEstadia > 0 ? `<div class="quarto-preco-total">Total para ${diasEstadia} noite(s): R$ ${precoTotal}</div>` : ''}
                <button class="btn-add-carrinho" onclick="adicionarAoCarrinho('${q.id}')" ${diasEstadia === 0 ? 'disabled' : ''}>🛒 Reservar agora</button>
            </div>`;
    }).join('');
}

function renderizarServicos() {
    const grid = document.getElementById('gridServicos');
    if (grid) grid.innerHTML = servicos.map(s => `<div class="servico-card"><div class="servico-imagem"><img src="${s.imagem}"></div><span class="servico-icone">${s.icone}</span><h4>${s.nome}</h4><p>${s.descricao}</p></div>`).join('');
    const gridInicial = document.getElementById('gridServicosIniciais');
    if (gridInicial) gridInicial.innerHTML = servicosIniciais.map(s => `<div class="servico-card"><div class="servico-imagem"><img src="${s.imagem}"></div><span class="servico-icone">${s.icone}</span><h4>${s.nome}</h4><p>${s.descricao}</p></div>`).join('');
}

function renderizarAvaliacoes() {
    const listaAv = document.getElementById('listaAvaliacoes');
    const quantidadeAv = document.getElementById('quantidadeAvaliacoes');
    if (!listaAv) return;
    listaAv.innerHTML = avaliacoes.map(a => `<div class="avaliacao-card"><div class="avaliacao-header"><span>${a.nome}</span><span>${a.data}</span></div><div class="avaliacao-estrelas">${'⭐'.repeat(a.estrelas)}${'☆'.repeat(5-a.estrelas)}</div><p>${a.comentario}</p></div>`).join('');
    if (quantidadeAv) quantidadeAv.textContent = `(${avaliacoes.length} avaliações reais)`;
}

// ===== FUNÇÕES DO CARRINHO =====
function adicionarAoCarrinho(quartoId) {
    if (diasEstadia === 0) { alert('Selecione as datas primeiro.'); return; }
    const quarto = quartos.find(q => q.id === quartoId);
    const existente = carrinho.find(item => item.id === quartoId);
    if (existente) existente.quantidade++;
    else carrinho.push({ ...quarto, quantidade: 1 });
    atualizarCarrinho();
    atualizarContadorCarrinho();
    alert(`${quarto.nome} adicionado à sua reserva!`);
}

function removerDoCarrinho(quartoId) {
    carrinho = carrinho.filter(item => item.id !== quartoId);
    atualizarCarrinho();
    atualizarContadorCarrinho();
}

function atualizarContadorCarrinho() {
    const qtd = carrinho.reduce((total, item) => total + item.quantidade, 0);
    const el = document.getElementById('carrinhoQuantidade');
    if (el) el.textContent = qtd;
}

function atualizarCarrinho() {
    const conteudo = document.getElementById('carrinhoConteudo');
    const totalEl = document.getElementById('carrinhoTotal');
    if (!conteudo) return;
    if (carrinho.length === 0) {
        conteudo.innerHTML = '<p style="text-align:center;color:#64748b;">Sua reserva está vazia</p>';
        if (totalEl) totalEl.innerHTML = '';
        return;
    }
    let totalGeral = 0, html = '';
    carrinho.forEach(item => {
        const subtotal = item.precoDiaria * diasEstadia * item.quantidade;
        totalGeral += subtotal;
        html += `<div class="carrinho-item"><div><h4>${item.nome}</h4><p>${diasEstadia} noite(s) x R$ ${item.precoDiaria}</p><p>Qtde: ${item.quantidade}</p></div><div>R$ ${subtotal}</div><button class="btn-remover-item" onclick="removerDoCarrinho('${item.id}')">Remover</button></div>`;
    });
    conteudo.innerHTML = html;
    if (totalEl) totalEl.innerHTML = `Total: R$ ${totalGeral}`;
}

// ===== FUNÇÕES DE RESERVAS =====
function adicionarReserva(reserva) { reservas.push(reserva); atualizarContadorReservas(); }
function atualizarContadorReservas() { const el = document.getElementById('reservasQuantidade'); if (el) el.textContent = reservas.length; }
function abrirReservas() {
    const modal = document.getElementById('modalReservas');
    const conteudo = document.getElementById('reservasConteudo');
    if (reservas.length === 0) conteudo.innerHTML = '<p style="text-align:center;color:#64748b;">Você ainda não tem reservas</p>';
    else {
        let html = '';
        reservas.forEach((r, i) => {
            html += `<div class="reserva-item"><div class="reserva-header"><h4>Reserva #${i+1}</h4><span class="reserva-status">Confirmada</span></div><div class="reserva-detalhes"><div>Check-in: ${r.checkin}</div><div>Check-out: ${r.checkout}</div><div>Noites: ${r.noites}</div><div>Pagamento: ${r.pagamento}</div></div><div class="reserva-total">Total: R$ ${r.total}</div></div>`;
        });
        conteudo.innerHTML = html;
    }
    modal.classList.remove('oculto');
}

// ===== FUNÇÕES DE DATA =====
function definirDataMinima() {
    const hoje = new Date();
    const data = `${hoje.getFullYear()}-${String(hoje.getMonth()+1).padStart(2,'0')}-${String(hoje.getDate()).padStart(2,'0')}`;
    const input = document.getElementById('checkinDate');
    if (input) { input.min = data; input.value = data; }
}

function calcularDias() {
    const checkinInput = document.getElementById('checkinDate').value;
    const checkoutInput = document.getElementById('checkoutDate').value;
    if (!checkinInput || !checkoutInput) { alert('Selecione as datas.'); return false; }
    const hoje = new Date(); hoje.setHours(0,0,0,0);
    checkinDate = new Date(checkinInput); checkinDate.setHours(0,0,0,0);
    if (checkinDate < hoje) { alert('Check-in não pode ser anterior a hoje.'); return false; }
    checkoutDate = new Date(checkoutInput); checkoutDate.setHours(0,0,0,0);
    if (checkoutDate <= checkinDate) { alert('Check-out deve ser após check-in.'); return false; }
    diasEstadia = Math.ceil((checkoutDate - checkinDate) / (1000*60*60*24));
    renderizarQuartos();
    return true;
}

// ===== FUNÇÕES DE PAGAMENTO =====
function calcularTotalCarrinho() { return carrinho.reduce((total, item) => total + item.precoDiaria * diasEstadia * item.quantidade, 0); }
function selecionarPagamento(tipo) {
    pagamentoSelecionado = tipo;
    document.querySelectorAll('.pagamento-opcao').forEach(opt => { opt.classList.remove('selecionado'); opt.querySelector('input').checked = false; });
    const selecionada = document.querySelector(`.pagamento-opcao input[value="${tipo}"]`).closest('.pagamento-opcao');
    selecionada.classList.add('selecionado'); selecionada.querySelector('input').checked = true;
    document.getElementById('btnConfirmarPagamento').disabled = false;
    const total = calcularTotalCarrinho();
    let msg = '';
    if (tipo === 'pix') msg = `📱 PIX com 5% de desconto! Total: R$ ${(total*0.95).toFixed(2)}`;
    else if (tipo === 'credito') msg = '💳 Pagamento com cartão de crédito.';
    else if (tipo === 'debito') msg = '💳 Pagamento com cartão de débito.';
    else msg = '📄 Pagamento com boleto bancário.';
    document.getElementById('infoPagamento').innerHTML = msg;
}

function abrirPagamento() {
    if (carrinho.length === 0) { alert('Adicione itens ao carrinho.'); return; }
    fecharModal('modalCarrinho');
    const resumo = document.getElementById('resumoPagamento');
    let total = 0, html = '<h3>Resumo da reserva</h3>';
    carrinho.forEach(item => {
        const subtotal = item.precoDiaria * diasEstadia * item.quantidade;
        total += subtotal;
        html += `<div class="resumo-item"><span>${item.nome} (${item.quantidade}x)</span><span>R$ ${subtotal}</span></div>`;
    });
    html += `<div class="resumo-total"><span>Total</span><span>R$ ${total}</span></div>`;
    resumo.innerHTML = html;
    document.getElementById('modalPagamento').classList.remove('oculto');
    pagamentoSelecionado = null;
    document.querySelectorAll('.pagamento-opcao').forEach(opt => opt.classList.remove('selecionado'));
    document.getElementById('btnConfirmarPagamento').disabled = true;
    document.getElementById('infoPagamento').innerHTML = '';
}

function confirmarPagamento() {
    if (!pagamentoSelecionado) { alert('Selecione uma forma de pagamento.'); return; }
    const total = calcularTotalCarrinho();
    let tipoPagamento = '';
    if (pagamentoSelecionado === 'credito') tipoPagamento = 'Cartão de Crédito';
    else if (pagamentoSelecionado === 'debito') tipoPagamento = 'Cartão de Débito';
    else if (pagamentoSelecionado === 'pix') tipoPagamento = 'PIX';
    else tipoPagamento = 'Boleto';
    const novaReserva = {
        checkin: new Date(document.getElementById('checkinDate').value).toLocaleDateString('pt-BR'),
        checkout: new Date(document.getElementById('checkoutDate').value).toLocaleDateString('pt-BR'),
        noites: diasEstadia,
        pagamento: tipoPagamento,
        total: total.toFixed(2)
    };
    adicionarReserva(novaReserva);
    fecharModal('modalPagamento');
    document.getElementById('confirmacaoDetalhe').innerHTML = `Pagamento confirmado!<br>Valor total: R$ ${total.toFixed(2)}`;
    document.getElementById('modalConfirmacao').classList.remove('oculto');
    carrinho = [];
    atualizarContadorCarrinho();
}

// ===== MODAIS =====
function mostrarDetalhesQuarto(id) {
    const q = quartos.find(q => q.id === id);
    if (!q) return;
    document.getElementById('modalDetalhesConteudo').innerHTML = `<h2>${q.nome}</h2><img src="${q.imagem}" style="width:100%;border-radius:20px;margin-bottom:1rem;"><p>${q.descricao}</p><p><strong>Capacidade:</strong> ${q.capacidade}</p><p><strong>Cama:</strong> ${q.cama}</p><div class="modal-preco">R$ ${q.precoDiaria}/noite</div><button class="btn-acao-login" onclick="fecharModal('modalDetalhes')">Fechar</button>`;
    document.getElementById('modalDetalhes').classList.remove('oculto');
}
function abrirCarrinho() { document.getElementById('modalCarrinho').classList.remove('oculto'); atualizarCarrinho(); }
function fecharModal(modalId) { document.getElementById(modalId).classList.add('oculto'); }
function abrirTermosModal() { document.getElementById('modalTermos').classList.remove('oculto'); }
function abrirPrivacidadeModal() { document.getElementById('modalPrivacidade').classList.remove('oculto'); }
function initHeaderScroll() {
    const cabecalho = document.getElementById('cabecalho');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) cabecalho.classList.add('fixo');
        else cabecalho.classList.remove('fixo');
    });
}
function inicializarEstrelas() {
    const estrelas = document.querySelectorAll('.estrela');
    if (!estrelas.length) return;
    estrelas.forEach(e => {
        e.addEventListener('mouseover', function() {
            const val = parseInt(this.dataset.valor);
            estrelas.forEach((el, idx) => { el.textContent = idx < val ? '⭐' : '☆'; });
        });
        e.addEventListener('click', function() { avaliacaoAtual = parseInt(this.dataset.valor); });
        e.addEventListener('mouseout', () => {
            estrelas.forEach((el, idx) => { el.textContent = idx < avaliacaoAtual ? '⭐' : '☆'; });
        });
    });
}
function adicionarAvaliacao() {
    const comentario = document.getElementById('comentarioInput').value.trim();
    if (avaliacaoAtual === 0) { alert('Selecione as estrelas.'); return; }
    if (!comentario) { alert('Escreva um comentário.'); return; }
    const usuario = document.getElementById('userNameDisplay').textContent;
    const data = new Date();
    const mes = data.toLocaleString('pt-BR', { month: 'short' }).replace('.','');
    avaliacoes.unshift({ nome: usuario, data: `${mes} ${data.getFullYear()}`, estrelas: avaliacaoAtual, comentario });
    renderizarAvaliacoes();
    document.getElementById('comentarioInput').value = '';
    avaliacaoAtual = 0;
    document.querySelectorAll('.estrela').forEach(e => e.textContent = '☆');
    alert('Avaliação enviada!');
}

// ===== LOGIN E CADASTRO =====
function validarCadastro() {
    const email = document.getElementById('cadEmail').value.trim();
    const telefone = document.getElementById('cadTelefone').value.trim();
    const cpf = document.getElementById('cadCpf').value.trim();
    const senha = document.getElementById('cadSenha').value;
    if (!email || !telefone || !cpf || !senha) { alert('Preencha todos os campos.'); return false; }
    const cpfLimpo = cpf.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) { alert('CPF inválido.'); return false; }
    const telefoneLimpo = telefone.replace(/\D/g, '');
    if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) { alert('Telefone inválido.'); return false; }
    if (senha.length < 6) { alert('Senha deve ter no mínimo 6 caracteres.'); return false; }
    if (document.getElementById('aceitoTermos') && !document.getElementById('aceitoTermos').checked) {
        alert('Aceite os Termos de Uso e Política de Privacidade.');
        return false;
    }
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    if (usuarios.find(u => u.email === email)) { alert('E-mail já cadastrado.'); return false; }
    if (usuarios.find(u => u.cpf === cpfLimpo)) { alert('CPF já cadastrado.'); return false; }
    const novoUsuario = { email, telefone, cpf: cpfLimpo, senha, nomeCompleto: document.getElementById('cadNomeCompleto').value, prefNome: document.getElementById('cadPrefNome').value };
    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    alert('Cadastro realizado com sucesso!');
    document.getElementById('cadastroForm').reset();
    if (document.getElementById('aceitoTermos')) document.getElementById('aceitoTermos').checked = false;
    ativarTab(document.getElementById('btnLoginTab'));
    return true;
}

function validarLogin() {
    const loginInput = document.getElementById('loginEmailOuTelefone').value.trim();
    const senha = document.getElementById('loginSenha').value;
    if (!loginInput || !senha) { alert('Preencha e-mail/telefone e senha.'); return false; }
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    let usuario = null;
    if (loginInput.includes('@')) usuario = usuarios.find(u => u.email === loginInput);
    else {
        const telLimpo = loginInput.replace(/\D/g, '');
        usuario = usuarios.find(u => u.telefone.replace(/\D/g, '') === telLimpo);
    }
    if (!usuario) { alert('Usuário não encontrado.'); return false; }
    if (usuario.senha !== senha) { alert('Senha incorreta.'); return false; }
    document.getElementById('userNameDisplay').textContent = usuario.prefNome || usuario.nomeCompleto.split(' ')[0];
    document.getElementById('telaInicial').classList.add('oculto');
    document.getElementById('conteudoPrincipal').classList.remove('oculto');
    document.getElementById('areaLogin').classList.add('oculto');
    return true;
}

function ativarTab(tab) {
    const btns = [document.getElementById('btnLoginTab'), document.getElementById('btnCadastroTab'), document.getElementById('btnEsqueciSenhaTab')];
    const forms = [document.getElementById('formLogin'), document.getElementById('formCadastro'), document.getElementById('formEsqueciSenha')];
    btns.forEach(b => b.classList.remove('ativo'));
    tab.classList.add('ativo');
    forms.forEach(f => f.classList.add('oculto'));
    if (tab === btns[0]) forms[0].classList.remove('oculto');
    else if (tab === btns[1]) forms[1].classList.remove('oculto');
    else forms[2].classList.remove('oculto');
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    definirDataMinima();
    renderizarServicos();
    renderizarAvaliacoes();
    renderizarQuartos();
    inicializarEstrelas();
    initHeaderScroll();
    
    // Máscaras
    const cpfInput = document.getElementById('cadCpf');
    const telInput = document.getElementById('cadTelefone');
    if (cpfInput) cpfInput.addEventListener('input', () => aplicarMascaraCPF(cpfInput));
    if (telInput) telInput.addEventListener('input', () => aplicarMascaraTelefone(telInput));
    
    // Eventos
    document.getElementById('btnAbrirLogin').onclick = () => document.getElementById('areaLogin').classList.remove('oculto');
    document.getElementById('btnIniciarReserva').onclick = () => document.getElementById('areaLogin').classList.remove('oculto');
    document.getElementById('fecharLogin').onclick = () => document.getElementById('areaLogin').classList.add('oculto');
    document.getElementById('fecharLoginBtn').onclick = () => document.getElementById('areaLogin').classList.add('oculto');
    document.getElementById('btnLoginTab')?.addEventListener('click', () => ativarTab(document.getElementById('btnLoginTab')));
    document.getElementById('btnCadastroTab')?.addEventListener('click', () => ativarTab(document.getElementById('btnCadastroTab')));
    document.getElementById('btnEsqueciSenhaTab')?.addEventListener('click', () => ativarTab(document.getElementById('btnEsqueciSenhaTab')));
    document.getElementById('linkEsqueciSenha')?.addEventListener('click', (e) => { e.preventDefault(); ativarTab(document.getElementById('btnEsqueciSenhaTab')); });
    document.getElementById('mudarParaLogin')?.addEventListener('click', (e) => { e.preventDefault(); ativarTab(document.getElementById('btnLoginTab')); });
    document.getElementById('voltarParaLogin')?.addEventListener('click', (e) => { e.preventDefault(); ativarTab(document.getElementById('btnLoginTab')); });
    document.getElementById('loginForm')?.addEventListener('submit', (e) => { e.preventDefault(); validarLogin(); });
    document.getElementById('cadastroForm')?.addEventListener('submit', (e) => { e.preventDefault(); validarCadastro(); });
    document.getElementById('btnLogout')?.addEventListener('click', () => {
        document.getElementById('conteudoPrincipal').classList.add('oculto');
        document.getElementById('telaInicial').classList.remove('oculto');
        ativarTab(document.getElementById('btnLoginTab'));
    });
    document.getElementById('carrinhoIcon')?.addEventListener('click', abrirCarrinho);
    document.getElementById('fecharCarrinho')?.addEventListener('click', () => fecharModal('modalCarrinho'));
    document.getElementById('btnIrParaPagamento')?.addEventListener('click', abrirPagamento);
    document.getElementById('fecharPagamento')?.addEventListener('click', () => fecharModal('modalPagamento'));
    document.getElementById('btnConfirmarPagamento')?.addEventListener('click', confirmarPagamento);
    document.getElementById('fecharConfirmacao')?.addEventListener('click', () => fecharModal('modalConfirmacao'));
    document.getElementById('btnFecharConfirmacao')?.addEventListener('click', () => fecharModal('modalConfirmacao'));
    document.getElementById('fecharDetalhes')?.addEventListener('click', () => fecharModal('modalDetalhes'));
    document.getElementById('calcularDatas')?.addEventListener('click', calcularDias);
    document.getElementById('btnEnviarAvaliacao')?.addEventListener('click', adicionarAvaliacao);
    document.getElementById('reservasIcon')?.addEventListener('click', abrirReservas);
    document.getElementById('fecharReservas')?.addEventListener('click', () => fecharModal('modalReservas'));
    document.getElementById('abrirTermosModal')?.addEventListener('click', (e) => { e.preventDefault(); abrirTermosModal(); });
    document.getElementById('abrirPrivacidadeModal')?.addEventListener('click', (e) => { e.preventDefault(); abrirPrivacidadeModal(); });
    document.getElementById('fecharTermosModal')?.addEventListener('click', () => fecharModal('modalTermos'));
    document.getElementById('fecharPrivacidadeModal')?.addEventListener('click', () => fecharModal('modalPrivacidade'));
    
    window.addEventListener('click', (e) => { if (e.target.classList.contains('modal')) e.target.classList.add('oculto'); });
});

window.mostrarDetalhesQuarto = mostrarDetalhesQuarto;
window.adicionarAoCarrinho = adicionarAoCarrinho;
window.removerDoCarrinho = removerDoCarrinho;
window.fecharModal = fecharModal;
window.selecionarPagamento = selecionarPagamento;