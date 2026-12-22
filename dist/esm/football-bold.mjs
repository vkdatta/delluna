export const name="football-bold";
export const id="dl_b284be2341534e71bde2";
export const url=new URL("../icons/leisure/sports/football/football-bold.svg?v=1648d4d51778b47fa93e90149fd7c09e0c3b1a772f64da61de8621d73b3a5f8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
