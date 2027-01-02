export const name="stylus-brush-fill";
export const id="dl_84d4f413a7aca81e110b";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-brush/stylus-brush-fill.svg?v=749a10ef2cba233ff53eb6b734c0f83ba417c4223fe75a6a26e11d013df2ae8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
