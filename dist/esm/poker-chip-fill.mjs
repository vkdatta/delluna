export const name="poker-chip-fill";
export const id="dl_287f147a2920e1e5d78a";
export const url=new URL("../icons/leisure/games-toys/poker-chip/poker-chip-fill.svg?v=26a56ad604ac2d499bed9f190c5e8480e3e8ddb55972bec56a1774ea8037c80a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
