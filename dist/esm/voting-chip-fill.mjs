export const name="voting-chip-fill";
export const id="dl_a2fe5474d407f27f2ca8";
export const url=new URL("../icons/devices/hardware-components/voting-chip/voting-chip-fill.svg?v=02b5ba92a6ac4003160755a4350fdf1ef1cc87b06eb2d1edbe64be2c2594c825",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
