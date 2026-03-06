# Exercicio Gulp

Este projeto foi criado para atender ao exercicio com as seguintes tarefas no Gulp:

- compilacao de SASS;
- processamento de imagens do material de apoio;
- detalhamento do JavaScript (concat + minificacao + sourcemap);
- geracao de arquivo com especificacoes das imagens.

## Estrutura

- `gulpfile.js`: definicao das tarefas.
- `src/scss`: arquivos fonte SASS.
- `src/js`: arquivos fonte JavaScript.
- `build`: saida do build (gerada pelo Gulp).

## Comandos

```bash
npm install
npm run build
```

Tarefas avulsas:

```bash
npm run sass
npm run images
npm run js
```
