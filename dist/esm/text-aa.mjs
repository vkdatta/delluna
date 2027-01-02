export const name="text-aa";
export const id="dl_7fa0337d07271db4a887";
export const url=new URL("../icons/text-editing/headings-fonts/text-aa/text-aa.svg?v=e964560ce335191f6bfc660ee8be894d6459561516152f9fceaddb0b8d00b0d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
