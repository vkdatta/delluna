export const name="microphone-slash";
export const id="dl_58cf90f2d8eb44968d59";
export const url=new URL("../icons/media/audio-devices-volume/microphone-slash/microphone-slash.svg?v=fca7244103fc780eec4124d0a9f10237d92fab2c05e038a9f0c1d87ccb8d951c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
