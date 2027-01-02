export const name="construction-fill";
export const id="dl_1a05a7ec830bd5fe673d";
export const url=new URL("../icons/tools-energy/hand-tools/construction/construction-fill.svg?v=38be04ad8cf4dabd5e1bf51fea837cc6f4391b93eeb54d10c3720b5c9777bbbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
