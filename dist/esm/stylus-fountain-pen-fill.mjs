export const name="stylus-fountain-pen-fill";
export const id="dl_125ea18dbb08866aa46c";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-fountain-pen/stylus-fountain-pen-fill.svg?v=0d60f8159bff274a59d66c26752956a2967d52fcd786fd8dcd4d1def72011ac3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
