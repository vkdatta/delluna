export const name="caret-circle-double-left-duotone";
export const id="dl_f1e49587325c405c9ebb";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-double-left/caret-circle-double-left-duotone.svg?v=3c21a093cbd33f53e4767d10eb6d6841d94000f64b1b0cfdd1fab849298824e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
