export const name="hearing-aid-left";
export const id="dl_077f70211892e1fae0e4";
export const url=new URL("../icons/media/audio-devices-volume/hearing-aid-left/hearing-aid-left.svg?v=065d9a2b0c870343047bce73e5f77276619e784ff19d825295debcdac6f4abbc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
