export const name="sliders-duotone";
export const id="dl_5f252e7149321c664a72";
export const url=new URL("../icons/ui/selection-controls/sliders/sliders-duotone.svg?v=a6a14829ebaab84f08003b8fad99ed08048a99318bc6faabebb5bd0ff79633af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
