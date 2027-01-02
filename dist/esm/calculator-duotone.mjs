export const name="calculator-duotone";
export const id="dl_0448a2bf88974f828dce";
export const url=new URL("../icons/math/operators/calculator/calculator-duotone.svg?v=b110d038082f3e83a167ff1c410f00802fa57c80e6d6fdc6e2c468487a6c87c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
