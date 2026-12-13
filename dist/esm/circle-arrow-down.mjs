export const name="circle-arrow-down";
export const id="dl_9bb9aaa240644edda2a6";
export const url=new URL("../icons/arrows/in-circle-square/circle-arrow-down/circle-arrow-down.svg?v=caede6b5eeac1b3fa0228fc5f84c453017b48c29297896f2a1595276371f3be5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
