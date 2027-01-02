export const name="photo-camera-fill";
export const id="dl_5b8d6733ecfc4bff0bc8";
export const url=new URL("../icons/media/photography-camera/photo-camera/photo-camera-fill.svg?v=27a8198de845bd0df5b175b8093c2e5aa02af3db823589f555651caf2048ac53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
