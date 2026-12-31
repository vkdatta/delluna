export const name="door-open-2";
export const id="dl_81856af8aabc38b88d0b";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door_open/door-open-2/door-open-2.svg?v=8a59c8a6a51fc750d149626587727721f0283a6d5340779500866bfadaa0cf38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
