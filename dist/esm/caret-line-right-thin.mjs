export const name="caret-line-right-thin";
export const id="dl_90f750122ddf4278a4e1";
export const url=new URL("../icons/arrows/chevrons-carets/caret-line-right/caret-line-right-thin.svg?v=2a481a58523fd8794bd1876f26a3b0b58d03880882ff7d6085b288e60f331538",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
