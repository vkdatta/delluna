export const name="copy-x";
export const id="dl_d3d438c73bba460886aa";
export const url=new URL("../icons/ui/actions/copy-x/copy-x.svg?v=c5266908534ef3dd955f43971708a10699c08978ad74e4939fe08cdae07c456a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
