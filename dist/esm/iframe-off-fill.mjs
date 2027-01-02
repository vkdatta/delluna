export const name="iframe-off-fill";
export const id="dl_5257b8539e07beab7159";
export const url=new URL("../icons/development/code/iframe-off/iframe-off-fill.svg?v=c67c7c6fc070a24daa2edfd513aa0dad6a4087c1d4996633b0326e4b7a0fae03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
