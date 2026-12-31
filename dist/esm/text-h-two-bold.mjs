export const name="text-h-two-bold";
export const id="dl_28cfec7bef3bb627cef4";
export const url=new URL("../icons/text-editing/headings-fonts/text-h-two/text-h-two-bold.svg?v=5463e52e7db6bea14b003a9f583f5ef9e900b1c4d81cc0c8fa36ac8da2f2791a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
