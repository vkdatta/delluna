export const name="letter-circle-h-duotone";
export const id="dl_12ecc8c56d7d485a8c9b";
export const url=new URL("../icons/text-editing/headings-fonts/letter-circle-h/letter-circle-h-duotone.svg?v=5962d878f35d1ebb66879c059887d006b2577f6633996f1ad94218e0df92e877",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
