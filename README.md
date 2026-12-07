# Central do Mestre — estrutura multicampanha (v3)
Esta branch é uma proposta em revisão. A main continua na versão 2 até aprovação.

- `index.html`: seletor genérico. Enquanto houver uma só campanha, abre diretamente A Turma Esquecida.
- `core/campaigns.js`: cadastro de campanhas.
- `core/storage.js`: armazenamento isolado, migração segura e validação de backups.
- `core/style.css`: estilos compartilhados e correção de imagens nos marcadores dos mapas.
- `campanhas/a-turma-esquecida/`: dados, interface e regras próprias da campanha.
- `assets/`: recursos já publicados, mantidos temporariamente no caminho legado para que não se percam imagens ou links.

## Proteção dos dados
Novo identificador: `central-mestre.campanhas.a-turma-esquecida.v3`.
Ao abrir pela primeira vez no mesmo navegador, os dados do identificador `santacecilia.central.mestre.v1` são copiados para o novo. A chave antiga **não é apagada**.
Backups da v2 continuam aceitos. Faça backup no celular antes de publicar.
Nenhum progresso é sincronizado entre dispositivos automaticamente.

## Alteração nos mapas
A regra de largura mínima agora se aplica somente à imagem grande da planta, não à imagem do Selo da Permanência dentro do botão. O selo fica contido no marcador sem expandir a página.

O aplicativo continua acessível no endereço original do GitHub Pages: o seletor redireciona para a campanha ativa. O service worker usa atualização pela rede para código, com alternativa offline.
