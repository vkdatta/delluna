export const name="letter-circle-p-thin";
export const id="dl_fad6f457034d43bd8019";
export const url=new URL("../icons/text-editing/headings-fonts/letter-circle-p/letter-circle-p-thin.svg?v=b05e5a575cb840a55ea4cf9a0692ae266900597f37961c71d14f5c32a6c6c3da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
