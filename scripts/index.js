import getData from "./getDados.js";

// Mapeia os elementos DOM que você deseja atualizar
const elements = {
    top5: document.querySelector('[data-name="top5"]'),
    releases: document.querySelector('[data-name="releases"]'),
    series: document.querySelector('[data-name="series"]')
};

// Função para criar a lista de filmes

// Função para criar a lista de filmes
function criarListaFilmes(elemento, dados) {
    // Verifique se há um elemento <ul> dentro da seção
    const ulExistente = elemento.querySelector('ul');

    // Se um elemento <ul> já existe dentro da seção, remova-o
    if (ulExistente) {
        elemento.removeChild(ulExistente);
    }

    const ul = document.createElement('ul');
    ul.className = 'lista';
    const listaHTML = dados.map((filme) => `
        <li>
            <a href="/detalhes.html?id=${filme.id}">
                <img src="${filme.poster}" alt="${filme.titulo}">
            </a>
        </li>
    `).join('');

    ul.innerHTML = listaHTML;
    elemento.appendChild(ul);
}

// Função genérica para tratamento de erros
function lidarComErro(mensagemErro) {
    console.error(mensagemErro);
}

const selectCategory = document.querySelector('[data-categories]');
const sectionsToHide = document.querySelectorAll('.section'); // Adicione a classe CSS 'hide-when-filtered' às seções e títulos que deseja ocultar.

selectCategory.addEventListener('change', function () {
    const category = document.querySelector('[data-name="category"]');
    const selectedCategory = selectCategory.value;

    if (selectedCategory === 'all') {

        for (const section of sectionsToHide) {
            section.classList.remove('hidden')
        }
        category.classList.add('hidden');

    } else {

        for (const section of sectionsToHide) {
            section.classList.add('hidden')
        }

        category.classList.remove('hidden')
        // Faça uma solicitação para o endpoint com a categoria selecionada
        getData(`/series/category/${selectedCategory}`)
            .then(data => {
                criarListaFilmes(category, data);
            })
            .catch(error => {
                lidarComErro("An error occurred while fetching data for the selected category.");
            });
    }
});

// Array de URLs para as solicitações
geraSeries();
function geraSeries() {
    const urls = ['/series/top5', '/series/releases', '/series'];

    // Faz todas as solicitações em paralelo
    Promise.all(urls.map(url => getData(url)))
        .then(data => {
            criarListaFilmes(elements.top5, data[0]);
            criarListaFilmes(elements.releases, data[1]);
            criarListaFilmes(elements.series, data[2].slice(0, 5));
        })
        .catch(error => {
            lidarComErro("An error occurred while fetching data from the API.");
        });

}
