export const name="list-chevrons-up-down";
export const id="dl_2c48af1c869f4644968f";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-up-down/list-chevrons-up-down.svg?v=dcc5267d2bf58437b322f20a338897c91f4f3f42950dcf08bdd2c61b3514fd78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
