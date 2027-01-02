export const name="mic-double";
export const id="dl_df1cd0b2e605a46bf077";
export const url=new URL("../icons/media/audio-devices-volume/mic-double/mic-double.svg?v=2a2deb3497724cc30d5d901d62574f61baf5c4dd6455d67898b13e40fbbcdc7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
