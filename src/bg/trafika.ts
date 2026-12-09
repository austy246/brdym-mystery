import { wrap, npc, OL } from '../art';
import bgUrl from '../img/bg-trafika.jpg?inline';

/**
 * TRAFIKA paní Dvořáčkové. Pozadí je hotový obrázek, paní stojí za pultem.
 * Hotspoty (640x360): pani (255,120,60,96), kavovar (505,85,75,220),
 * noviny (5,50,190,210), lizatka (253,100,160,35), vychod (580,110,60,210).
 */

const trafika = wrap(`
<defs><clipPath id="tpult"><rect x="0" y="0" width="640" height="217"/></clipPath></defs>
<image href="${bgUrl}" x="0" y="0" width="640" height="360" preserveAspectRatio="none"/>
<!-- cedule přes nečitelný nápis v obrázku -->
<rect x="282" y="78" width="114" height="24" rx="3" fill="#c8322b" ${OL}/>
<text x="339" y="95" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="15" fill="#fff" letter-spacing="1.5">TRAFIKA</text>
<g clip-path="url(#tpult)">${npc('trafikantka', 285, 300, 0.95)}</g>
`);

export default trafika;
