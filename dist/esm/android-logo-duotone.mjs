export const name="android-logo-duotone";
export const id="dl_429b5a8079ac4331afc0";
export const url=new URL("../icons/brands/logos/android-logo/android-logo-duotone.svg?v=6f1bf280a082a9d35efbf4164e428416b01c4533b94689d1ac7bad8eddadab0a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
