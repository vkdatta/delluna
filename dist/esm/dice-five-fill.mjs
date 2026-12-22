export const name="dice-five-fill";
export const id="dl_c4c740f46f1d4c8cb0bd";
export const url=new URL("../icons/leisure/games-toys/dice-five/dice-five-fill.svg?v=2b03cd50e0c21464a5b30a88f3900900e6636d9ee6191414a892fc5975b6b8f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
