export const name="arrow-bend-left-up-light";
export const id="dl_038736d63dfb4d148b61";
export const url=new URL("../icons/arrows/straight/arrow-bend-left-up/arrow-bend-left-up-light.svg?v=04180a5c33db3275e2a94451fa132bd06c1a9ac030746c27ccb1c4f95c5c9157",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
