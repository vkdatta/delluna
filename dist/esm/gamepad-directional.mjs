export const name="gamepad-directional";
export const id="dl_e2893e493afb44918a69";
export const url=new URL("../icons/leisure/games-toys/gamepad-directional/gamepad-directional.svg?v=015f5019c424d2b58c2110e564ec32060402c3b7dd5fac5afd2cdc7a2b406298",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
