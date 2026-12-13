export const name="highlighter-circle";
export const id="dl_0d95b71a66d541b4b849";
export const url=new URL("../icons/text-editing/formatting/highlighter-circle/highlighter-circle.svg?v=3aabe4c17a8b222e388eb47f5179f610bf0a24e6890b79d9a8e91c950939a303",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
