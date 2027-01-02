export const name="mfg-nest-yale-lock";
export const id="dl_bb04e7ca7e49eaa0b58c";
export const url=new URL("../icons/smart-home/nest-devices/mfg-nest-yale-lock/mfg-nest-yale-lock.svg?v=d2448cdfb5706f040d0d35215538c2de3c5caed94b60f132b3e65d21ea1b44a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
