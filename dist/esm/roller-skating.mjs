export const name="roller-skating";
export const id="dl_1dcc2a9d6f6afae7c4c4";
export const url=new URL("../icons/leisure/sports/roller-skating/roller-skating.svg?v=84bec64a473015a516dbcb462e7495d2dc8b1422e7ed1c9d1b267ea220f31690",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
