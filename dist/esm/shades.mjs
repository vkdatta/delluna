export const name="shades";
export const id="dl_a607d3d5f2f7f567ac1d";
export const url=new URL("../icons/smart-home/doors-windows-furniture/shades/shades.svg?v=590635aecf5222a40cd02b18de9a3cac5bdfed5361fde1ddd53e36e656e123a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
