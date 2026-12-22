export const name="arrow-range-fill";
export const id="dl_2edef4dd0ab0d9ec6fce";
export const url=new URL("../icons/arrows/straight/arrow-range/arrow-range-fill.svg?v=1afff0bb4325ca1bb00be052931c37399891ff31b749045e82fc832d0a0050c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
