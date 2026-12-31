export const name="text-italic-duotone";
export const id="dl_0351f71580f26e283adf";
export const url=new URL("../icons/text-editing/headings-fonts/text-italic/text-italic-duotone.svg?v=4feaea6f92f1a2b3bb494cb7a377c5618191c0d9c5cc991fd6dd6a6d8b5d8f24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
