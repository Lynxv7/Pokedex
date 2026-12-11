# Pokédex Explorer

Projeto educacional em HTML, CSS e JavaScript puro para o desafio de projeto da Formação JavaScript Developer da DIO. Inspirado no [projeto original](https://github.com/digitalinnovationone/js-developer-pokedex), com implementação independente.

## Recursos
- 151 Pokémon de Kanto via [PokéAPI](https://pokeapi.co/), busca por nome ou número e filtro por tipo.
- Carregamento em lotes de 12 requisições, paginação visual, detalhes, atributos e tratamento de erros.
- Interface responsiva, navegação por teclado e elementos HTML semânticos.

## Executar
Na raiz do projeto, execute `python -m http.server 8000` (ou use Live Server do VS Code) e abra http://localhost:8000. A aplicação depende de internet para consultar a API e imagens. Não há backend, dependências de npm ou chaves de API.

## Testar
Com Node.js 18 ou superior, execute `node --test tests/*.test.mjs`. Os testes usam dados simulados; não exigem acesso à PokéAPI.

## Organização
- `index.html`: estrutura e elementos de interface.
- `styles.css`: identidade visual e responsividade.
- `poke-api.mjs`: requisições, tratamento de erros e normalização.
- `filters.mjs`: busca, filtros e formatação.
- `app.mjs`: renderização do DOM e eventos.
- `tests/`: testes unitários.

## Créditos
Desafio DIO, dados e imagens da PokéAPI. Pokémon e seus personagens pertencem aos respectivos titulares. Projeto não oficial, para fins educacionais.
