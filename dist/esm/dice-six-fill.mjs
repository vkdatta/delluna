export const name="dice-six-fill";
export const id="dl_b5f25e556e634eccbe1a";
export const url=new URL("../icons/leisure/games-toys/dice-six/dice-six-fill.svg?v=e89e98d2c96a3d1de7fad82497b0a1c3736bc1d34dcb36817e6a83d0850a09da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
