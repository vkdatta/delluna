export const name="hand-package-fill";
export const id="dl_7dc9704641b464bf7666";
export const url=new URL("../icons/people/hands-gestures/hand-package/hand-package-fill.svg?v=5c154a6369f9d91170b19c9f8189be87527696fde24818ced87991b24e9ad07d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
