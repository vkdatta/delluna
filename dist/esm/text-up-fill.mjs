export const name="text-up-fill";
export const id="dl_22768764eccb7056acb0";
export const url=new URL("../icons/text-editing/headings-fonts/text-up/text-up-fill.svg?v=6ddaeadbda5574a87a6bba2d22ec3e29d8947e8b4b2ca2b0167b22c268e82f34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
