export const name="chevrons-down";
export const id="dl_b11fdd6e83e84740b21b";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down/chevrons-down.svg?v=19c5a79d5ff2affba37b70ba35749741ff70b24514c630d315f3de74ce655cc9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
