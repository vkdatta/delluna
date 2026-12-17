export const name="check-square-duotone";
export const id="dl_d094670aaed9443ca365";
export const url=new URL("../icons/ui/selection-controls/check-square/check-square-duotone.svg?v=a3d0750f54db82659ffa0b66daf3a06b7b79680843b1018c2051984c03a23b24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
