export const name="selectAll";
export const id="dl_1adb7f6aa93b026b4caf";
export const url=new URL("../icons/ui/selection-controls/selectAll/selectAll.svg?v=aeb3878e50280d6f56f90858d2db569a12bec50bbe7a592cbe45b3cbd12303d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
