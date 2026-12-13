export const name="ellipsis";
export const id="dl_3cc1859898ab4eaaaa2a";
export const url=new URL("../icons/ui/menus-navigation/ellipsis/ellipsis.svg?v=c963795e1e38b81051cf385375e66892fe409e14cdf541a1607038c292b74536",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
