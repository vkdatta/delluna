export const name="square-arrow-up";
export const id="dl_12855b01c5fc4af08446";
export const url=new URL("../icons/arrows/in-circle-square/square-arrow-up/square-arrow-up.svg?v=a551ec4eb5007bfb3bea99b8a1f11525d89db30b92e3a6330fab3db76e0732c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
