export const name="fit-screen-fill";
export const id="dl_3f0110976c68f96bf4a6";
export const url=new URL("../icons/arrows/expand-collapse/fit-screen/fit-screen-fill.svg?v=867fe743425f6b8a4f0bb201241bcb6a2c07cafa3ffeba75f73dc342535a4a47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
