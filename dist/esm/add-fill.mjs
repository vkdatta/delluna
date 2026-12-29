export const name="add-fill";
export const id="dl_36a86db102634e2f85dd";
export const url=new URL("../icons/math/operators/add/add-fill.svg?v=0a2cdbf1ad582ed6a5bc492f789f853b7242d5adc1a9396bf03567ffe7d69565",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
