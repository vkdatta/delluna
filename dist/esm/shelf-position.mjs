export const name="shelf-position";
export const id="dl_a56e518df84c820af815";
export const url=new URL("../icons/ui/layout-panels/shelf-position/shelf-position.svg?v=f8d57443d4b09230ce38e8530827256adec00e329e6d0916e66bac36f25def21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
