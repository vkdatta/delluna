export const name="up";
export const id="dl_47d6795d396f2a6e4a55";
export const url=new URL("../icons/arrows/straight/up/up.svg?v=c43ef6491ea7d1dd5570696deaed4c219fce7bd58cbb9d14b27924918b56588a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
