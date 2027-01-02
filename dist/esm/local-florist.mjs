export const name="local-florist";
export const id="dl_f97559a5f781f7610932";
export const url=new URL("../icons/nature/plants-trees/local-florist/local-florist.svg?v=438d9158502be82644a4acd55ba2b740016f1528fafb2caff59b58d7b8f9b354",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
