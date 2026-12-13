export const name="square-dashed-bottom";
export const id="dl_5f4c2348eee84ccc86e9";
export const url=new URL("../icons/shapes/basic-shapes/square-dashed-bottom/square-dashed-bottom.svg?v=66ffda7e7a63dfd4da97ee1fafb461e2047dbe5093c8d406a6d4fbacd405fa94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
