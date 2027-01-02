export const name="emoji-objects-fill";
export const id="dl_8affa032ce2984ad1b22";
export const url=new URL("../icons/smart-home/lighting/emoji-objects/emoji-objects-fill.svg?v=d1534048165065d9d7aeb70d24bbb2487d092842e96b0014f11c4283b349c2ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
