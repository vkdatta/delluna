export const name="door-open-duotone";
export const id="dl_68d7ca148f5a4b329e9f";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door-open/door-open-duotone.svg?v=8945a92753e77632d19fe4b82f587f53a781c5cc50ce8fbf23df6a8ff567f533",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
