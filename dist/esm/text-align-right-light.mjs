export const name="text-align-right-light";
export const id="dl_a51c9b1596b738a2352f";
export const url=new URL("../icons/text-editing/alignment/text-align-right/text-align-right-light.svg?v=d6c07dfb757c017b9f494c294bc0ffefa3609f6a889f626dff89342ba41b8ed8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
