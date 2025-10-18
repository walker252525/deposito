// VARIÁVEIS GLOBAIS
// 1. Referência ao formulário (para escutar o envio)
const formCadastro = document.getElementById('form-cadastro');
// 2. Referência ao container onde a lista será exibida
const containerLista = document.getElementById('container-lista');

// CHAVE DE ARMAZENAMENTO NO LOCALSTORAGE
// Usamos uma chave única para salvar e recuperar nossos dados.
const STORAGE_KEY = 'listaDeConferencia';

// --- FUNÇÕES DE ARMAZENAMENTO (localStorage) ---

/**
 * 1. Recupera a lista de produtos salva no localStorage.
 * @returns {Array} Retorna a lista de produtos ou um array vazio se não houver dados.
 */
function obterProdutosSalvos() {
    // Tenta obter os dados da chave
    const dadosSalvos = localStorage.getItem(STORAGE_KEY);
    
    // Se houver dados, converte de JSON (texto) para Objeto JavaScript
    if (dadosSalvos) {
        return JSON.parse(dadosSalvos);
    }
    
    // Se não houver, retorna um array vazio
    return [];
}

/**
 * 2. Salva a lista de produtos atualizada no localStorage.
 * @param {Array} produtos - O array de produtos a ser salvo.
 */
function salvarProdutos(produtos) {
    // Converte o Objeto JavaScript (array) para JSON (texto) e salva
    localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
}


// --- FUNÇÕES DA INTERFACE (DOM) ---

/**
 * 3. Cria o elemento HTML (div) de um único produto para exibição.
 * @param {Object} produto - Objeto contendo nome e quantidade.
 * @param {number} index - A posição do produto no array (usado para remoção).
 * @returns {HTMLElement} O elemento div do produto.
 */
function criarItemProdutoHTML(produto, index) {
    // Cria a div principal do item
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('produto-item');
    
    // Adiciona o conteúdo do produto (Nome e Quantidade)
    itemDiv.innerHTML = `
        <div class="produto-info">
            <span class="nome">${produto.nome}</span>
            <span class="quantidade">Qtd: ${produto.quantidade}</span>
        </div>
        <button class="remover-btn" data-index="${index}">Remover</button>
    `;

    // Retorna o elemento criado
    return itemDiv;
}

/**
 * 4. Renderiza (desenha) toda a lista de produtos na tela.
 * Esta função é chamada ao carregar a página e após cada cadastro/remoção.
 */
function renderizarLista() {
    // 1. Limpa o conteúdo atual da lista
    containerLista.innerHTML = '';
    
    // 2. Obtém a lista mais recente de produtos
    const produtos = obterProdutosSalvos();
    
    // 3. Verifica se há produtos para exibir
    if (produtos.length === 0) {
        // Se a lista estiver vazia, exibe a mensagem padrão
        containerLista.innerHTML = '<div class="produto-item exemplo-item"><span class="nome">Nenhum produto cadastrado ainda.</span></div>';
        return; // Termina a função
    }

    // 4. Cria e adiciona o elemento de cada produto ao container
    produtos.forEach((produto, index) => {
        const itemHTML = criarItemProdutoHTML(produto, index);
        containerLista.appendChild(itemHTML);
    });
}


// --- FUNÇÕES DE AÇÃO ---

/**
 * 5. Função chamada ao enviar o formulário (cadastro).
 * @param {Event} event - O evento de envio do formulário.
 */
function adicionarProduto(event) {
    // Previne o comportamento padrão de recarregar a página
    event.preventDefault();
    
    // 1. Pega os valores dos campos
    const nomeInput = document.getElementById('nome-produto');
    const quantidadeInput = document.getElementById('quantidade-produto');
    // Obs: Por enquanto, a foto é ignorada, mas o campo de input está pronto no HTML!
    
    const nome = nomeInput.value.trim();
    const quantidade = parseInt(quantidadeInput.value);
    
    // 2. Validação simples
    if (nome === '' || isNaN(quantidade) || quantidade <= 0) {
        alert('Por favor, preencha o nome do produto e uma quantidade válida.');
        return;
    }
    
    // 3. Cria o novo objeto produto
    const novoProduto = {
        nome: nome,
        quantidade: quantidade,
        data: new Date().toLocaleDateString() // Opcional: Adicionar a data do cadastro
    };
    
    // 4. Obtém a lista atual, adiciona o novo produto e salva
    const produtos = obterProdutosSalvos();
    produtos.push(novoProduto);
    salvarProdutos(produtos);
    
    // 5. Atualiza a lista na tela e limpa o formulário
    renderizarLista();
    formCadastro.reset(); // Limpa todos os campos do formulário
    nomeInput.focus(); // Coloca o cursor no campo nome para o próximo item
}

/**
 * 6. Função para remover um produto da lista.
 * @param {number} index - O índice (posição) do produto a ser removido no array.
 */
function removerProduto(index) {
    // 1. Obtém a lista atual
    const produtos = obterProdutosSalvos();
    
    // 2. Remove o item do array usando o método splice
    // O splice(index, 1) remove 1 elemento a partir da posição 'index'
    produtos.splice(index, 1);
    
    // 3. Salva a nova lista sem o item removido
    salvarProdutos(produtos);
    
    // 4. Atualiza a lista na tela
    renderizarLista();
}

// --- INICIALIZAÇÃO DA APLICAÇÃO ---

// 7. Adiciona o "ouvinte" de evento ao formulário (quando o botão de Adicionar é clicado)
formCadastro.addEventListener('submit', adicionarProduto);

// 8. Adiciona um "ouvinte" de evento ao container da lista para lidar com os botões "Remover"
// Usamos "event delegation" para escutar cliques em botões criados dinamicamente
containerLista.addEventListener('click', (event) => {
    // Verifica se o clique foi em um botão com a classe 'remover-btn'
    if (event.target.classList.contains('remover-btn')) {
        // Pega o índice salvo no atributo 'data-index' do botão
        const indexParaRemover = parseInt(event.target.dataset.index);
        
        // Chama a função de remoção
        removerProduto(indexParaRemover);
    }
});

// 9. Chama a função de renderização assim que a página é carregada
// Isso garante que os itens salvos anteriormente sejam exibidos
document.addEventListener('DOMContentLoaded', renderizarLista);