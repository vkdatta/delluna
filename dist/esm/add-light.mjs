export const name="add-light";
export const id="dl_c9e1fc0c7ac746fba449";
export const url=new URL("../icons/math/operators/add/add-light.svg?v=7ead8acf044718f76dfd04a68252126e356af6d87717d0eb36d583eef42d64b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
