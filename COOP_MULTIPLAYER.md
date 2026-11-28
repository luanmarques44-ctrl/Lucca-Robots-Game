# Modo cooperativo: Terminal de Amigos

A primeira expedição em dupla usa a praça como entrada e acontece no Distrito Vulcânico. O robô que cria a sala é o anfitrião. O código de seis dígitos expira em 15 minutos se a entrada ainda estiver pendente. A sala tem até quatro jogadores, contando o anfitrião. O mesmo código convida até três pessoas. O anfitrião aprova cada convidado e começa quando todos os presentes escolherem robôs. A senha `LUCCA` só libera os raros para o convidado na sala aprovada. O servidor decide o estado dos faróis, da luta e da vitória.

Durante a expedição os jogadores conservam câmeras e controles próprios. O portal perto da chegada permite troca de robô quando ninguém está no combate. O Dragão ganha vida conforme o tamanho do grupo. A vitória registra os dois faróis, a insígnia do Dragão e 120 moedas no perfil de cada participante. O progresso individual e a posição da aventura solo ficam disponíveis quando a pessoa deixa a sala. O navegador pode retomar uma sala ainda ativa na mesma aba. O servidor de salas usa memória, então uma reinicialização encerra as salas abertas.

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
