export const name="subwoofer";
export const id="dl_a45e6ebcf80c0a4f438d";
export const url=new URL("../icons/media/audio-devices-volume/subwoofer/subwoofer.svg?v=7775dfe836a2023c4ebf25895bde1a3d10553aee57d978eaee55a4af4e4ff039",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
