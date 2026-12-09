import './style.css';
import { settings, saveSettings, click, previewVolume, stopVoice } from './audio';
import { mapBackground } from './backgrounds';
import { h } from './dom';
import { Engine, hasSave } from './engine';
import { pixelView } from './render';

const app = document.getElementById('app') as HTMLElement;

function mount(screen: HTMLElement): void {
  stopVoice();
  app.replaceChildren(screen);
}

/* ---------------- Menu ---------------- */

function startGame(resume: boolean): void {
  const engine = new Engine(showMenu);
  mount(engine.screen);
  if (resume && engine.load()) return;
  engine.newGame();
}

function showMenu(): void {
  const screen = h('div', 'screen menuscreen');
  const mapEl = h('div', 'map');
  const mv = pixelView(320);
  mapEl.append(mv.el);
  mv.set(mapBackground);
  const menu = h('div', 'menu');
  menu.append(
    mapEl,
    h('p', 'subtitle', 'Detektivní adventura'),
    h('h1', 'title', 'Záhada<br>v Brdýmově'),
  );
  if (hasSave()) {
    const cont = h('button', 'btn', 'Pokračovat');
    cont.onclick = () => {
      click();
      startGame(true);
    };
    menu.append(cont);
  }
  const play = h('button', hasSave() ? 'btn ghost' : 'btn', hasSave() ? 'Nová hra' : 'Hrát');
  const opts = h('button', 'btn ghost', 'Nastavení');
  play.onclick = () => {
    click();
    startGame(false);
  };
  opts.onclick = () => {
    click();
    showSettings();
  };
  const help = h('button', 'btn ghost', 'Nápověda');
  help.onclick = () => {
    click();
    showHelp();
  };
  menu.append(play, opts, help, h('div', 'year', 'Brdýmov, 1999'));
  screen.append(menu);
  mount(screen);
}

/* ---------------- Nápověda ---------------- */

const walkthrough: string[] = [
  '<b>Náměstí:</b> vyber <i>Použít</i> a klikni na podstavec. Najdeš útržek o šrotu.',
  '<b>Trafika:</b> předmět Dvacetikoruna použij na kávovar. Dostaneš černou kávu.',
  '<b>Hospoda:</b> kávu použij na štamgasty. Prozradí, že rohlík odvezlo velké auto s modrým majáčkem a žebříkem.',
  '<b>Náměstí → ukazatel vlevo (dvůr sběratele):</b> Zapomenutý řízek použij na psa. Pak můžeš do domku.',
  '<b>Sběratel Kocour:</b> nejdřív „Máte krásnou sbírku“ (prozradí drb o čtyřech stech klikách), pak „Víte něco o rohlíku“. Dostaneš dopis od starosty.',
  '<b>Trafika, paní Dvořáčková:</b> zeptej se „Co se v Brdýmově povídá?“ a pak jí řekni drb o klikách. Prozradí, že starosta volal do šrotu.',
  '<b>Obecní úřad, starosta:</b> řekni „Vím, že jste ho prodal do šrotu.“ Musíš mít útržek, dopis, svědectví z hospody i z trafiky. Dostaneš klíč od zbrojnice.',
  '<b>Zbrojnice:</b> klikni na zakrytý předmět (stáhneš plachtu), Pepa se přizná. Pak na rohlík použij Služební průkaz. Otevře se poklopec a najdeš pekařův dopis.',
  '<b>Konec:</b> nejlepší konec dostaneš, když zvolíš „Pepo, vrátíme ho na podstavec a nikdo se nic nedozví.“ Když Pepu zatkneš, hra skončí hůř.',
  '<i>Zasekl jsi se? V rozhovoru s Pepou je téma „Nevím, kudy dál“, které poradí, co dál.</i>',
];

function showHelp(): void {
  const screen = h('div', 'screen menuscreen');
  const menu = h('div', 'menu');
  const panel = h('div', 'panel help');
  panel.append(h('h2', '', 'Jak vyhrát'));
  const list = h('ol', 'steps');
  for (const s of walkthrough) list.append(h('li', '', s));
  panel.append(list);
  const back = h('button', 'btn', 'Zpět');
  back.onclick = () => {
    click();
    showMenu();
  };
  menu.append(panel, back);
  screen.append(menu);
  mount(screen);
}

/* ---------------- Nastavení ---------------- */

function showSettings(): void {
  const screen = h('div', 'screen menuscreen');
  const menu = h('div', 'menu');
  const panel = h('div', 'panel');
  panel.append(h('h2', '', 'Nastavení'));

  const volRow = h('div', 'row');
  const volLabel = h('label', '', 'Hlasitost <output></output>');
  const volOut = volLabel.querySelector('output') as HTMLOutputElement;
  const vol = h('input');
  vol.type = 'range';
  vol.min = '0';
  vol.max = '100';
  vol.value = String(Math.round(settings.volume * 100));
  volOut.textContent = `${vol.value} %`;
  vol.oninput = () => {
    settings.volume = Number(vol.value) / 100;
    volOut.textContent = `${vol.value} %`;
    saveSettings();
  };
  vol.onchange = previewVolume;
  volRow.append(volLabel, vol);

  const spdRow = h('div', 'row');
  const spdLabel = h('label', '', 'Rychlost textu <output></output>');
  const spdOut = spdLabel.querySelector('output') as HTMLOutputElement;
  const names = ['', 'pomalu', 'normálně', 'rychle', 'okamžitě'];
  const spd = h('input');
  spd.type = 'range';
  spd.min = '1';
  spd.max = '4';
  spd.step = '1';
  spd.value = String(settings.textSpeed);
  spdOut.textContent = names[settings.textSpeed];
  spd.oninput = () => {
    settings.textSpeed = Number(spd.value);
    spdOut.textContent = names[settings.textSpeed];
    saveSettings();
  };
  spdRow.append(spdLabel, spd);

  const voiceRow = h('div', 'row');
  const voiceLabel = h('label', '', 'Mluvené hlasy <input type="checkbox">');
  const voiceBox = voiceLabel.querySelector('input') as HTMLInputElement;
  voiceBox.checked = settings.voices;
  voiceBox.onchange = () => {
    settings.voices = voiceBox.checked;
    saveSettings();
    click();
  };
  voiceRow.append(voiceLabel);

  const back = h('button', 'btn', 'Zpět');
  back.onclick = () => {
    click();
    showMenu();
  };
  panel.append(volRow, spdRow, voiceRow);
  menu.append(panel, back);
  screen.append(menu);
  mount(screen);
}

showMenu();
