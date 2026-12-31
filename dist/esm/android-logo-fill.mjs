export const name="android-logo-fill";
export const id="dl_817390ebed7a4962b5c1";
export const url=new URL("../icons/brands/logos/android-logo/android-logo-fill.svg?v=059914e2907b1909c12d6741708f97407935b5af88cfef19100de13aa6909510",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
