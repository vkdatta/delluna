export const name="stylus-note-fill";
export const id="dl_e6d5b2ab9b0824fff32a";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-note/stylus-note-fill.svg?v=baf726c169f0fa878f167272941c8d5099c5b0c81a46f2c570059fe3a67ddfe2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
