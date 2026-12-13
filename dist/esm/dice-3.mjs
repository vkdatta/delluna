export const name="dice-3";
export const id="dl_f909c83767ec4da785e8";
export const url=new URL("../icons/leisure/games-toys/dice-3/dice-3.svg?v=7b3198d554d1bc379304d49a64fbae679c78959b3eb35fa7ac6aad0ca050a416",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
