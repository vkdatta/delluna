export const name="battery-vertical-full-fill";
export const id="dl_8ca93062cf0a424884c5";
export const url=new URL("../icons/mobile/battery/battery-vertical-full/battery-vertical-full-fill.svg?v=45459147257232c922ba50ec9f180b43524643465e31e74e02ebc0a9227a7ef0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
