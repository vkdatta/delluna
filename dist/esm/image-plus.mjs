export const name="image-plus";
export const id="dl_0e6588bc8fa34c8da0e4";
export const url=new URL("../icons/media/images-gallery/image-plus/image-plus.svg?v=c1d026eecbcbde89fe48377c1f11678206f6cf424689dc01e557cf0d5db51b12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
