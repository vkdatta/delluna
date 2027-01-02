export const name="stylus-pen-fill";
export const id="dl_db5d8d96f875c71b688e";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-pen/stylus-pen-fill.svg?v=7eb0ecc6710bdaed9a97fb3a550e388f6839a000b3fbdb73a4af9d3e577516d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
