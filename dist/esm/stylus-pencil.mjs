export const name="stylus-pencil";
export const id="dl_9f8385276f7ed5b75860";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-pencil/stylus-pencil.svg?v=b42f92fe52ee8c2af0d3b9a49341962372437000352788947867f629a48e6630",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
