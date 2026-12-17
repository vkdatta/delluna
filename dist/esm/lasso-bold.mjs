export const name="lasso-bold";
export const id="dl_a9e3aa18815e443fb779";
export const url=new URL("../icons/shapes/geometry-vector/lasso/lasso-bold.svg?v=c88f39146530a82535bcd5ffa7ad3e6b35227406d34103e9b776a31c0cf81516",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
