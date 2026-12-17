export const name="letter-circle-h-light";
export const id="dl_f51d4b8fb0034c7a9ecd";
export const url=new URL("../icons/text-editing/headings-fonts/letter-circle-h/letter-circle-h-light.svg?v=fb22ea921a9c010cccde942690a8344026beb1d8e6fa690b7dc306af5b7cca19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
