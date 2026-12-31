export const name="microsoft-powerpoint-logo-fill";
export const id="dl_587ee1ce544d4850a304";
export const url=new URL("../icons/brands/logos/microsoft-powerpoint-logo/microsoft-powerpoint-logo-fill.svg?v=6ba575aea5faa77a1f3a6b33b070cb24fc58ba51d27396b95deea68a76b03d0b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
