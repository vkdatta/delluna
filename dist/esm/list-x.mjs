export const name="list-x";
export const id="dl_c91b381fb6f54f278e90";
export const url=new URL("../icons/text-editing/lists/list-x/list-x.svg?v=6e339ecd27eca427c212514f5fafabb690f9a15159a37f6f0e11a7345ed43202",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
