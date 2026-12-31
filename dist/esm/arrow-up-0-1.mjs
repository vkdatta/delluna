export const name="arrow-up-0-1";
export const id="dl_3c444ea7d8d64a7f86e7";
export const url=new URL("../icons/arrows/straight/arrow-up-0-1/arrow-up-0-1.svg?v=b10f5ac00e018ad324d717bd5ad053493483700c2c6a1f93338dfbaccbccf4cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
