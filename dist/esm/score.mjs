export const name="score";
export const id="dl_8de6425fb54ec8a183a5";
export const url=new URL("../icons/leisure/sports/score/score.svg?v=c89718fa144f0e3bd152f2b6d4af54fbf85f01529eb22b7406995ea3c3d1a59f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
