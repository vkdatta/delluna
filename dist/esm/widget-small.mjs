export const name="widget-small";
export const id="dl_96d41e104b4fcacf0b46";
export const url=new URL("../icons/mobile/apps/widget-small/widget-small.svg?v=6e2c3be6dea6d21e25fc16441a2596df0e19a0de121a552bfa351b70ed47727f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
