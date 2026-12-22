export const name="motion-photos-auto-fill";
export const id="dl_20167e94765aec0ab1a5";
export const url=new URL("../icons/media/images-gallery/motion-photos-auto/motion-photos-auto-fill.svg?v=6c8bd44dace7e80c4fc078582b5383381cfa30a0a90a270a3e7817b2a129b308",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
