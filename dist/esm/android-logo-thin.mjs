export const name="android-logo-thin";
export const id="dl_4010ab718ea34f7a9169";
export const url=new URL("../icons/brands/logos/android-logo/android-logo-thin.svg?v=142af1d8f2391cc0db30f8522738efcbace64f690ca01d2a4957d12fb3aba2d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
