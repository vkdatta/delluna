export const name="subwoofer-fill";
export const id="dl_c97037c455ebbdab8cf6";
export const url=new URL("../icons/media/audio-devices-volume/subwoofer/subwoofer-fill.svg?v=42ca12fbcd294249ef152f43830f01d0bf43265602039934e16ee5f9d18d863a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
