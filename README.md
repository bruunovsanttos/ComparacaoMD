# M&D — apresentação independente

Esta página fica fora dos dois sites institucionais. Apresenta capturas reais de ambas as versões, links, comparação factual e três escolhas com a mesma importância visual.

## Iniciar no computador atual

1. Execute Iniciar-apresentacao.cmd. Requer Node.js; sem instalar pacotes.
2. Mantenha a janela do servidor aberta.
3. Acesse http://localhost:8088/apresentacao/.
4. Para encerrar, use Ctrl+C na janela do servidor.

Os outros endereços são http://localhost:8088/v1/ e http://localhost:8088/v2/.

O servidor entrega somente GET/HEAD e é vinculado a 127.0.0.1, sem acesso pela rede local. Não escreve no original e não publica os sites. A porta padrão é 8088. Se já houver um servidor ativo, os endereços existentes continuam utilizáveis.

## Mover ou extrair o pacote

Mantenha MDTransportes-V2 e MDTransportes-Apresentacao lado a lado. O projeto original NÃO é incluído no pacote. Ajuste original em preview-config.json para o caminho original no computador (absoluto ou relativo a esta pasta). No computador atual: ../MDTransportes/MDtransportes. O campo v2 deve indicar a nova pasta V2.

O servidor pode ser iniciado manualmente com node preview.cjs. A variável PORT serve para testes de inicialização em outra porta; os links da página usam 8088. Para uso em outra porta ou hospedagem, ajuste ambos os links da versão 01/02 em index.html e a configuração do servidor. A página tem seus próprios assets e não carrega imagens de outra pasta.

## Preferência

Nenhuma opção vem selecionada. O visitante escolhe versão 01, versão 02 ou combinação, e pode escrever observações. Preparar minha preferência apenas exibe uma revisão. O botão seguinte abre o WhatsApp do desenvolvedor Bruno Vieira Santos: (11) 94965-1772. A mensagem é enviada somente após confirmação no WhatsApp. Não há registro remoto ou localStorage.

As capturas em assets/versao-01.jpg e assets/versao-02.jpg foram produzidas de sites reais no navegador com a mesma viewport (1440 × 1000). Não são mockups. As evidências completas desktop/mobile acompanham a entrega.

Execute node --test tests/messages.test.cjs para os testes unitários. index.html também pode ser aberto diretamente, mas os botões das versões precisam do servidor iniciado.
