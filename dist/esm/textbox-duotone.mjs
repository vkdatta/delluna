export const name="textbox-duotone";
export const id="dl_276bef2445ae7ef9ef1e";
export const url=new URL("../icons/text-editing/headings-fonts/textbox/textbox-duotone.svg?v=311b96296877f6bab90129130b1969916ec847612d3f010d799a0de6fc4536ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
