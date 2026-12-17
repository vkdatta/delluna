export const name="text-align-right-duotone";
export const id="dl_5fe8d0d2cb239414f1db";
export const url=new URL("../icons/text-editing/alignment/text-align-right/text-align-right-duotone.svg?v=2fc50d71d191b777d467df6fadd959e4e95374c8cfec719f689bc48695ccec63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
