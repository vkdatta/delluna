export const name="format-image-left-fill";
export const id="dl_a52ab333cfefe44a9a16";
export const url=new URL("../icons/text-editing/formatting/format-image-left/format-image-left-fill.svg?v=9876449b31f7889c6b1e0a1e4056e6b759df43ae03b91d871b3692bf1c81a3dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
