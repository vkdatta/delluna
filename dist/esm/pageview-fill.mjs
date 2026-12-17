export const name="pageview-fill";
export const id="dl_0b22668dcd43b28fcc4f";
export const url=new URL("../icons/ui/layout-panels/pageview/pageview-fill.svg?v=584b6a8349c47d811dd1d09a84e16f84441d68089b3a71d6ce4e8305eabbc2b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
