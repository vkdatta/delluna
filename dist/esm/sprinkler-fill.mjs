export const name="sprinkler-fill";
export const id="dl_bef82a932100f27e2b7e";
export const url=new URL("../icons/nature/plants-trees/sprinkler/sprinkler-fill.svg?v=646409466eb2b9536e327fa7237558c55aa9854cf9401c007d6ffec7281e5d97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
