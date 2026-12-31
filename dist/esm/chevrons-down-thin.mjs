export const name="chevrons-down-thin";
export const id="dl_1402de8dd3eb4b1a9160";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down/chevrons-down-thin.svg?v=e2fdc2c82c1c8c57a231b9364f59f20613df8fdf3c05d421fa66fe01971503f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
