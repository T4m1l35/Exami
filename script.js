
let idAtualPokemon = 1;


document.addEventListener('DOMContentLoaded', () => {


    const inputPesquisar = document.getElementById('input-pesquisar'); // Ajuste o ID conforme o seu HTML
    const btnPesquisar = document.getElementById('btn-pesquisar');     // Ajuste o ID conforme o seu HTML
    const btnAnterior = document.getElementById('btn-anterior');       // Ajuste o ID conforme o seu HTML
    const btnProximo = document.getElementById('btn-proximo');         // Ajuste o ID conforme o seu HTML

    const messageLoading = document.querySelector('.message-loading'); // Classe da mensagem de "Carregando"
    const mensagemErro = document.querySelector('.mensagem-erro');     // Classe da mensagem de erro 404
    const pokemonInfo = document.querySelector('.pokemon-info');       // Contentor com os dados do Pokémon
    const btnsNavegacao = document.querySelector('.btns-navegacao');   // Contentor dos botões de navegação

    const pokemonNome = document.querySelector('.pokemon-nome');
    const pokemonDescricao = document.querySelector('.pokemon-descricao');
    const pokemonImagem = document.querySelector('.pokemon-imagem');

    const fetchPokemon = async (pokemon) => {
        try {
            exibirLoading();


            const response = await fetch(`https://pokeapi.co{pokemon}`);


            if (!response.ok) {
                throw new Error('404 not found. Pokémon não encontrado');
            }


            const data = await response.json();


            preencherPokemonInfo(data);

            mensagemErro.classList.add('hidden');
            pokemonInfo.classList.remove('hidden');
            btnsNavegacao.classList.remove('hidden');

        } catch (error) {

            exibirErro();
        } finally {

            ocultarLoading();
        }
    };


    const preencherPokemonInfo = (pokemon) => {

        const imagemUrl = pokemon['sprites']['versions']['generation-v']['black-white']['animated']['front_default']
            || pokemon['sprites']['front_default'];

        pokemonImagem.src = imagemUrl;
        pokemonNome.innerHTML = `${pokemon.id} - ${pokemon.name}`;


        const altura = pokemon.height / 10;
        const peso = pokemon.weight / 10;
        const tipos = pokemon.types.map(typeInfo => typeInfo.type.name).join(', ');

        pokemonDescricao.innerHTML = `Altura: ${altura}m | Peso: ${peso}kg <br> Tipo: ${tipos}`;


        idAtualPokemon = pokemon.id;


        atualizarNavegacaoBotoes();
    };


    const exibirLoading = () => {
        messageLoading.classList.remove('hidden');
        pokemonInfo.classList.add('hidden');
        mensagemErro.classList.add('hidden');
        btnsNavegacao.classList.add('hidden');
    };

    const ocultarLoading = () => {
        messageLoading.classList.add('hidden');
    };


    const exibirErro = () => {
        pokemonNome.innerHTML = '';
        pokemonDescricao.innerHTML = '';
        pokemonImagem.src = '';

        mensagemErro.classList.remove('hidden');
        pokemonInfo.classList.add('hidden');
        btnsNavegacao.classList.add('hidden');
    };


    const atualizarNavegacaoBotoes = () => {
        btnAnterior.disabled = idAtualPokemon <= 1;
    };


    const atualizarBotaoPesquisa = () => {
        btnPesquisar.disabled = inputPesquisar.value.trim() === '';
    };


    btnPesquisar.addEventListener('click', () => {

        const query = inputPesquisar.value.trim().toLowerCase();
        if (query) {
            fetchPokemon(query);
        }
    });


    inputPesquisar.addEventListener('input', () => {
        atualizarBotaoPesquisa();
    });


    inputPesquisar.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btnPesquisar.click();
        }
    });

    btnAnterior.addEventListener('click', () => {
        if (idAtualPokemon > 1) {
            fetchPokemon(idAtualPokemon - 1);
        }
    });


    btnProximo.addEventListener('click', () => {
        fetchPokemon(idAtualPokemon + 1);
    });


    fetchPokemon(idAtualPokemon);
    atualizarBotaoPesquisa();
});
