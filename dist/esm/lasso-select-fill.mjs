export const name="lasso-select-fill";
export const id="dl_d6b2b2fd297b41722eb5";
export const url=new URL("../icons/shapes/geometry-vector/lasso-select/lasso-select-fill.svg?v=0cf0a9c013fdee71ca263f09cce33b5577d05e839f82c1a0410d99e03296bb1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
