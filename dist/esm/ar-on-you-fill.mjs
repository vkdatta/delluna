export const name="ar-on-you-fill";
export const id="dl_a98eafc54bb044c8ae1a";
export const url=new URL("../icons/devices/tablets-wearables/ar-on-you/ar-on-you-fill.svg?v=52e213ae0fb52052145937ba401f428fde3e8687085158ef3edaba191970fd6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
