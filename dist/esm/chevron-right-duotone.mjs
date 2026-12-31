export const name="chevron-right-duotone";
export const id="dl_3ed0bc27c05f4a89bcf6";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-right/chevron-right-duotone.svg?v=1de8933814e2b9bf150f86ab6882915a24b3db0b16acda042389dcf2ad3269a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
