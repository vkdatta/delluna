export const name="apps-fill";
export const id="dl_0e452dc1f5d5a496b482";
export const url=new URL("../icons/mobile/apps/apps/apps-fill.svg?v=df08ccc76f21a9445018197dac35a7bff0e82824f4c85bba947f7664ac8a6387",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
