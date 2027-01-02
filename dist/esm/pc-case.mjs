export const name="pc-case";
export const id="dl_02205d379228480881d1";
export const url=new URL("../icons/devices/computers/pc-case/pc-case.svg?v=0ff71de37bdd268cfaef8e3a7cf5bd667172685fe0595ec89cb71d46428b48cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
