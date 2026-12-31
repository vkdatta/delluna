export const name="dice-three";
export const id="dl_f97ecc84457c4fa992ba";
export const url=new URL("../icons/leisure/games-toys/dice-three/dice-three.svg?v=8685f9780bc73298d190e77fdd759efa672fee66a49600f4dc2ca40f166cb581",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
