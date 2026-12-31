export const name="chevrons-right-left-bold";
export const id="dl_1d39db1d33084847a524";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right-left/chevrons-right-left-bold.svg?v=cba08ad7918528df5ae9e3535474abcd2e00b2516a6fa2de2bec0bb7a3b26b32",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
