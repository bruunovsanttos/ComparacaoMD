# M&D — apresentação independente

Esta página compara duas propostas de site e fica separada dos sites institucionais.

## GitHub Pages

Esta pasta é a raiz do repositório. O index.html contém a página completa e carrega assets/, style.css, messages.js e script.js diretamente. Configure GitHub Pages para a raiz (/) da branch escolhida. Não é necessária uma subpasta adicional ComparacaoMD.

As imagens e os botões abrem os endereços públicos:
- Versão 01: https://bruunovsanttos.github.io/MDtransportes/
- Versão 02: https://bruunovsanttos.github.io/MDtransportesV2/

A apresentação publicada funciona como site estático, sem Node.js ou servidor local. Nenhum commit, push ou deploy foi realizado durante esta atualização.

## Visualização local opcional

Abra o index.html desta pasta diretamente no navegador ou execute Iniciar-apresentacao.cmd na mesma pasta. O iniciador requer Node.js e mantém o servidor em http://localhost:8088/apresentacao/ até encerrar a janela com Ctrl+C.

preview-config.json aponta para as pastas originais e V2 no Desktop, a partir da localização atual desta pasta. Esses caminhos são usados apenas pelo servidor de prévia; os botões da página usam os links públicos. Se mover os projetos, ajuste essa configuração.

## Preferência

As três opções têm a mesma importância visual e nenhuma vem pré-selecionada. O cliente pode escolher versão 01, versão 02 ou combinar elementos e escrever observações. Preparar minha preferência apenas exibe uma revisão; o botão seguinte abre a mensagem para Bruno Vieira Santos no WhatsApp (11) 94965-1772. O envio depende da confirmação no WhatsApp. Não há backend, localStorage ou envio automático.

As capturas em assets/versao-01.jpg e assets/versao-02.jpg são reais, produzidas da mesma viewport de 1440 × 1000. Não são mockups.

## Verificação

Na pasta ComparacaoMD, execute node --test tests/messages.test.cjs. Os arquivos HTML, CSS e JavaScript não exigem build nem instalação de pacotes.
