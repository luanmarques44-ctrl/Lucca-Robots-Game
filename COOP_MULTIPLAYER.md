# Modo cooperativo: Terminal de Amigos

A expedição cooperativa usa a praça como entrada e começa no Distrito Vulcânico. O robô que cria a sala é o anfitrião. O código de seis dígitos expira em 15 minutos se a entrada ainda estiver pendente. A sala tem até quatro jogadores, contando o anfitrião. O mesmo código convida até três pessoas. O anfitrião aprova cada convidado e começa quando todos os presentes escolherem robôs. A senha `LUCCA` só libera os raros para o convidado na sala aprovada. O servidor decide o estado dos faróis, da luta e da vitória.

Cada jogador tem câmera e controles próprios. Os nove distritos podem ser explorados a pé. No mapa, o anfitrião pode marcar um distrito e tocar em **Viajar em grupo** para levar todos ao portal de chegada. Os portais permitem trocar de robô fora do combate. O grupo compartilha os dois faróis do Dragão e os três cristais do Titã. A primeira vitória em cada um dos cinco chefões da sala dá a insígnia correspondente e 120 moedas para cada participante.

Todos os distritos têm patrulhas inimigas. Os jogadores da mesma sala veem os mesmos inimigos, podem somar seus golpes e acumulam um placar de patrulhas derrotadas. As patrulhas derrotadas retornam após um intervalo quando os jogadores se afastam.

O jogo mantém a posição e a história da aventura solo no perfil. O navegador pode retomar uma sala ainda ativa na mesma aba. O servidor de salas usa memória, então uma reinicialização encerra as salas abertas.

## Servir o cooperativo

Use Node 24 e uma instância do servidor atrás de HTTPS. Execute os comandos na raiz do repositório, com as dependências do workspace instaladas.

```bash
node artifacts/api-server/build.mjs
(cd artifacts/robos-do-lucca && PORT=3000 BASE_PATH=/ VITE_COOP_API_URL=/api/coop pnpm build)
PORT=3000 NODE_ENV=production COOP_WEB_ROOT="$PWD/artifacts/robos-do-lucca/dist/public" node artifacts/api-server/dist/index.mjs
```

A configuração acima serve o jogo e a API pelo mesmo domínio. Para manter o jogo no GitHub Pages, publique o servidor Node em um domínio HTTPS próprio e gere a versão do Pages com `BASE_PATH=/Lucca-Robots-Game/` e `VITE_COOP_API_URL=https://SEU-DOMINIO/api/coop`. O terminal aparece quando a versão tem um endpoint configurado.

## Render e GitHub Pages

O arquivo `render.yaml` define um serviço Node gratuito com uma instância e verificação em `/api/healthz`. No Render, crie um Blueprint para este repositório e selecione a branch `codex/cidade-central`. Mantenha o jogo no endereço atual do GitHub Pages para acessar o progresso que já está no celular. O build com `BASE_PATH=/Lucca-Robots-Game/` conecta ao serviço em `https://robos-do-lucca-salas.onrender.com/api/coop`. A variável `VITE_COOP_API_URL` pode substituir esse endereço em outros ambientes. O plano gratuito pode demorar mais para responder no primeiro acesso após ficar ocioso.
