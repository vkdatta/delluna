export const name="copyleft-light";
export const id="dl_e0de3ae9d877448b8979";
export const url=new URL("../icons/symbols/flags-signs/copyleft/copyleft-light.svg?v=a3bd29cc232fcd50e08ca34672c4806e166a9347e299980c9493fafb1035e7ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
