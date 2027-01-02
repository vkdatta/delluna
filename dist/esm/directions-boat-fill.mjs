export const name="directions-boat-fill";
export const id="dl_3ea9d030d03d2bc78bf1";
export const url=new URL("../icons/transport/air-sea/directions-boat/directions-boat-fill.svg?v=7ad12cabda2e574572bc80a4f40c3dd6626873e6e7228a77d0b19be9b7f2c640",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
