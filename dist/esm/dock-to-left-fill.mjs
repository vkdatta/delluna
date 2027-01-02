export const name="dock-to-left-fill";
export const id="dl_2329d1503eeb0db8ea39";
export const url=new URL("../icons/devices/peripherals/dock-to-left/dock-to-left-fill.svg?v=019a488374b0162e60ad40ab35bbf6c75d0b51e4a9785dd2023b5997b105f931",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
