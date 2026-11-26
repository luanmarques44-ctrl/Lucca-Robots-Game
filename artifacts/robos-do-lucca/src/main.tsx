const panel = document.getElementById('launch-panel')!;
const message = document.getElementById('launch-message')!;
const progress = document.getElementById('launch-progress') as HTMLProgressElement;
const play = document.getElementById('launch-play') as HTMLButtonElement;
const retry = document.getElementById('launch-retry') as HTMLButtonElement;
let opening = false;

async function openGame() {
  if (opening) return;
  opening = true;
  play.hidden = true;
  retry.hidden = true;
  message.textContent = 'Abrindo a aventura…';
  progress.removeAttribute('value');
  try {
    const [{ createRoot }, { default: App }, { createElement }] = await Promise.all([
      import('react-dom/client'), import('./App'), import('react'), import('./index.css'),
    ]);
    createRoot(document.getElementById('root')!).render(createElement(App));
    panel.remove();
  } catch {
    message.textContent = 'O jogo não carregou. Verifique a conexão e tente novamente.';
    progress.hidden = true;
    retry.hidden = false;
    retry.onclick = () => location.reload();
  }
}

function offlineFailed() {
  if (opening) return;
  message.textContent = 'A cópia para jogar sem internet ficou incompleta.';
  progress.hidden = true;
  play.hidden = false;
  retry.hidden = false;
  retry.onclick = prepareOffline;
}

async function prepareOffline() {
  retry.hidden = true;
  play.hidden = false;
  progress.hidden = false;
  progress.removeAttribute('value');
  message.textContent = 'Preparando o jogo para usar sem internet…';
  try {
    const scope = new URL(import.meta.env.BASE_URL, location.href).href;
    const existing = await navigator.serviceWorker.getRegistration(scope);
    if (existing?.scope === scope && existing.active?.scriptURL === new URL('sw.js',scope).href) {
      const current=navigator.serviceWorker.controller;
      if(navigator.onLine) {
        if(current) navigator.serviceWorker.addEventListener('controllerchange',()=>{
          if(!opening && navigator.serviceWorker.controller!==current)location.reload();
        },{once:true});
        if(current) {
          message.textContent='Verificando a versão do jogo…';
          await new Promise<void>(resolve=>{
            const timer=window.setTimeout(resolve,900);
            existing.update().then(()=>{
              if(existing.installing||existing.waiting)return;
              window.clearTimeout(timer);resolve();
            },()=>{window.clearTimeout(timer);resolve();});
          });
        }else void existing.update().catch(()=>{});
      }
      await openGame();
      return;
    }
    const registration = await navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js', { updateViaCache:'none' });
    if (registration.active || registration.waiting) {
      await openGame();
      return;
    }
    const worker = registration.installing;
    if (!worker) throw new Error('Instalação indisponível');
    const checkState = () => {
      if (worker.state === 'activated') void openGame();
      if (worker.state === 'redundant') offlineFailed();
    };
    worker.addEventListener('statechange', checkState);
    worker.postMessage({ type:'lucca-progress' });
    checkState();
  } catch {
    offlineFailed();
  }
}

play.onclick = openGame;
if (import.meta.env.PROD && window.isSecureContext && 'serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', event => {
    const status = event.data;
    if (opening || status?.type !== 'lucca-precache' || !status.total) return;
    progress.max = status.total;
    progress.value = status.completed;
    message.textContent = `Preparando o jogo sem internet · ${status.completed}/${status.total}`;
  });
  void prepareOffline();
} else {
  void openGame();
}
