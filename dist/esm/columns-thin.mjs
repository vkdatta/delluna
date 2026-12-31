export const name="columns-thin";
export const id="dl_d4d44401ff214b5eaf37";
export const url=new URL("../icons/text-editing/tables/columns/columns-thin.svg?v=a3f592cb3f5489c04f5dcf912b667398c12e213c6a46a981f1775e9608dbc870",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
