export const name="lasso-select-fill";
export const id="dl_d6b2b2fd297b41722eb5";
export const url=new URL("../icons/shapes/geometry-vector/lasso-select/lasso-select-fill.svg?v=65c77a9b20cce6bfd2be47199a5bed29e01b79634af99d95f03809f6a6166a16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
