export const name="poker_chip-fill";
export const id="dl_287f147a2920e1e5d78a";
export const url=new URL("../icons/leisure/games-toys/poker_chip/poker_chip-fill.svg?v=d7e5da9eebb6319a9ee581775b937ecf226f01067f8f302e7d4e65ae3d90a798",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
