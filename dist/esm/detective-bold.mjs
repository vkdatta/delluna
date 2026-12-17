export const name="detective-bold";
export const id="dl_3a83ec43bc3f44529803";
export const url=new URL("../icons/security/shields-protection/detective/detective-bold.svg?v=9ab43babb595c5c9bbcc6e29b95c37047eb0d741704d5a669fe761883bdc2842",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
