export const name="table-rows-fill";
export const id="dl_deac383273686f81c048";
export const url=new URL("../icons/text-editing/tables/table-rows/table-rows-fill.svg?v=744437f44ec862ac7ec91ea2955cdc7b42a28b096f7479a262706e8fe2ccfa29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
