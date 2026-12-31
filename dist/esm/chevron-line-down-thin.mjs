export const name="chevron-line-down-thin";
export const id="dl_f279f00faa6d4611b4f3";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-down/chevron-line-down-thin.svg?v=fa65028654ab025846deed4ae4b99d8ff47bbfd2d1b0d8bba0c3b60933bfefa1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
