export const name="arrow-circle-up-fill";
export const id="dl_45abab00081646289830";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up/arrow-circle-up-fill.svg?v=49e83ad23514b1cb00d38af84adf59bb4c9651224dcb2233d05fad31e7075508",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
