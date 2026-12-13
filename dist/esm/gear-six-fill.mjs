export const name="gear-six-fill";
export const id="dl_92748fed9948492cb100";
export const url=new URL("../icons/ui/settings/gear-six/gear-six-fill.svg?v=dc303bf88571d9aa8d56c30d2630303aa7aba4ca21c21010be3549d6c17666ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
