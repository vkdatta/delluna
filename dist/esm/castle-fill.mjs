export const name="castle-fill";
export const id="dl_4a0b2831c51ba827be9e";
export const url=new URL("../icons/maps-places/buildings/castle/castle-fill.svg?v=95d2beb5df8ce504c0390e2407620adb9780c80971c059c9de9be41e68468124",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
