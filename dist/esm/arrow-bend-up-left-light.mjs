export const name="arrow-bend-up-left-light";
export const id="dl_d6c36cb410ba49f6b21d";
export const url=new URL("../icons/arrows/straight/arrow-bend-up-left/arrow-bend-up-left-light.svg?v=1fb17aeb30d6001dad8042200cb8ed53502355f2df3a5f7e5e037416f07e7423",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
