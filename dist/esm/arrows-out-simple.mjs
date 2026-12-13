export const name="arrows-out-simple";
export const id="dl_2ac59544800c497989c7";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-simple/arrows-out-simple.svg?v=df766bb615bf2ec178d2fa0e095684b4da0ecc6eba1f228ffba00139f16a4611",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
