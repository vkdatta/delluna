export const name="arrow-bend-up-right-bold";
export const id="dl_1843b9af9b914328ba60";
export const url=new URL("../icons/arrows/straight/arrow-bend-up-right/arrow-bend-up-right-bold.svg?v=5765e89c54329509576828ea46fa36465d6032ef94aa0f2426f7942a1f2b8b87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
