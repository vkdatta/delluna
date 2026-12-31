export const name="arrow-bend-down-left-bold";
export const id="dl_a0d9e4ee5b204e7eaeda";
export const url=new URL("../icons/arrows/straight/arrow-bend-down-left/arrow-bend-down-left-bold.svg?v=defcd31e04ab1a7e03685c4e29453a942ef23f59a1bd91aae7f536ad80011a7f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
