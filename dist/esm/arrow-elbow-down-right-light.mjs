export const name="arrow-elbow-down-right-light";
export const id="dl_f62840b01d2f4678b438";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-right/arrow-elbow-down-right-light.svg?v=9c5c23cbec3a3cbb3aef98aa3298f598712ded1e5b8cfcbf4d841d317562fb22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
