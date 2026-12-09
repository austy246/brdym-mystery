import { wrap, npc, ol } from '../art';
import bgUrl from '../img/bg-hospoda.jpg?inline';

/**
 * HOSPODA U ROHLÍKU – vnitřek venkovské hospody. Pozadí je hotový obrázek,
 * postavy se kreslí přes něj a ořezávají se hranou stolu / pultu.
 * Hotspoty (640x360): stamgasti (10,160,165,90), hospodsky (525,95,90,100),
 * tabule (398,95,94,73), pipy (455,145,65,45), vychod (284,97,82,141).
 */

/** Půllitr (základna v bodě x,y). */
const mug = (x: number, y: number, level = 1): string => `
<g transform="translate(${x} ${y})">
  <path d="M-7 -17h14l-1.6 17h-10.8z" fill="#e9b52a" ${ol}/>
  <rect x="-7.4" y="-22" width="14.8" height="${5 + (1 - level) * 6}" rx="2.5" fill="#fffdf0" ${ol}/>
  <path d="M7 -14q8 1 0 10" stroke="#f4f1e6" stroke-width="2.4" fill="none"/>
</g>`;

const hospoda = wrap(`
<defs>
  <clipPath id="hstul"><rect x="0" y="0" width="640" height="233"/></clipPath>
  <clipPath id="hpult"><polygon points="400,0 640,0 640,196 400,178"/></clipPath>
</defs>
<image href="${bgUrl}" x="0" y="0" width="640" height="360" preserveAspectRatio="none"/>

<!-- štamgasti za stolem vlevo -->
<g clip-path="url(#hstul)">
  <g transform="rotate(-5 38 300)">${npc('stamgast1', 38, 306, 0.78)}</g>
  <g transform="rotate(7 92 300)">${npc('stamgast2', 92, 308, 0.76)}</g>
  ${npc('stamgast3', 146, 308, 0.8, true)}
</g>
${mug(30, 240, 1)}${mug(70, 243, 0.4)}${mug(118, 241, 1)}${mug(150, 240, 0.7)}
<text x="92" y="150" text-anchor="middle" font-family="Segoe Print, Comic Sans MS, cursive" font-size="13" fill="#6b4a2a" opacity=".9">Z z z . . .</text>

<!-- hospodský Lojza za pultem -->
<g clip-path="url(#hpult)">${npc('lojza', 570, 282, 0.95)}</g>
`);

export default hospoda;
