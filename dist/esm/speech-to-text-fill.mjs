export const name="speech-to-text-fill";
export const id="dl_d698f8eae3dd485ac3e8";
export const url=new URL("../icons/media/audio-devices-volume/speech-to-text/speech-to-text-fill.svg?v=f15c78829d875934b50d2a6bc5bce9b7ab7ceec57a6756e0cd5422f687d1c790",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
