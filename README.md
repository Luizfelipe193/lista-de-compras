# Estoque Fácil

Catálogo em HTML, CSS e JavaScript para imprimir uma folha de conferência da cozinha.

Abra `dist/index.html` no navegador. Cadastre cada produto com nome, categoria e unidade. O catálogo fica salvo no próprio navegador.

Clique em **Imprimir catálogo** para abrir a prévia de impressão em A4. A folha inclui todos os produtos cadastrados, agrupados por categoria, com campos para data, responsável, quantidade encontrada e marcações “Tem” ou “Em falta”. A busca filtra somente a tela.

Entregue a folha impressa à pessoa responsável pela conferência. Ela pode preencher os campos à mão.

Os cadastros salvos na versão anterior continuam disponíveis no mesmo navegador ao abrir o app pelo mesmo endereço. Um navegador sem catálogo salvo começa com a lista vazia.

## Transferir o catálogo

Abra a versão em que os produtos já aparecem, clique em **Copiar catálogo** e depois em **Copiar texto**. Na outra versão, clique em **Colar catálogo**, cole o texto completo e escolha **Importar produtos**. A importação mantém os cadastros existentes e ignora repetições de nome, categoria e unidade.

## GitHub Pages

Em **Settings → Pages**, use **Deploy from a branch**, selecione **main** e **/(root)**. O `index.html` da raiz abre o catálogo em `dist/index.html`.
