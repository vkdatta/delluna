export const name="chevrons-right-fill";
export const id="dl_c45739f7fd414e91a8c4";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right/chevrons-right-fill.svg?v=9a77e31c7fba28d0c962e48b8b9fe03cf6a8478fd529ef9209f5542bfdaaeac1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
