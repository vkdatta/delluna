export const name="format-image-left";
export const id="dl_0d5fd5509926962f14c6";
export const url=new URL("../icons/text-editing/formatting/format-image-left/format-image-left.svg?v=e8a391ee46dcd0b399e3dc21aa91e3f8f4f0ebeb1db3b777e85c4be35d48ead6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
