export const name="mobile";
export const id="dl_960d33bf4243b84efc55";
export const url=new URL("../icons/mobile/phone/mobile/mobile.svg?v=9831508be7f1f43459d353af88bf955821dd6ccc4f5d24e41ef4d3beb47e4b5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
