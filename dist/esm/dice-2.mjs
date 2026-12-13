export const name="dice-2";
export const id="dl_c2b9a726304447db8068";
export const url=new URL("../icons/leisure/games-toys/dice-2/dice-2.svg?v=4794dee9253b98884849f55ea8f21a9b1ac55c8d210f7d7d2ccac5ccfbb09459",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
