export const name="style-fill";
export const id="dl_0d88384066eef91a5c67";
export const url=new URL("../icons/drawing-design/color-effects/style/style-fill.svg?v=bf464047f4356eee118109749fa56ed63f630ec21128e6ea35c40eab09f5fcc3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
