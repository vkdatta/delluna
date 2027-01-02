export const name="vrpano-fill";
export const id="dl_688517475fb9e169fdd3";
export const url=new URL("../icons/devices/tablets-wearables/vrpano/vrpano-fill.svg?v=56ed61bbdf2a0e6d4327e391e4861eec41bc81a5c97e12d6e610c3367541ab86",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
