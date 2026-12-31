export const name="lamp-wall-up";
export const id="dl_0b2a0c555f15485c9a0d";
export const url=new URL("../icons/smart-home/lighting/lamp-wall-up/lamp-wall-up.svg?v=ddf0ee522d3bf7d34955d56a86fae9058f6fd0a6a8184190a3149083678139e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
