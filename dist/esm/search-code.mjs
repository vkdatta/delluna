export const name="search-code";
export const id="dl_e422ed7d46694499aefd";
export const url=new URL("../icons/ui/search-filter-sort/search-code/search-code.svg?v=fa8939a6e4936830572404bb91ce34696d55567e1f6a1134d6b4192f3af9e778",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
