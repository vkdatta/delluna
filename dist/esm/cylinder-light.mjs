export const name="cylinder-light";
export const id="dl_cedef46ec7ea479fb09e";
export const url=new URL("../icons/shapes/basic-shapes/cylinder/cylinder-light.svg?v=1af0fa62b5c6a4d84bc29dbcf6ac33a98b0da71e316299406f64375a2725173f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
