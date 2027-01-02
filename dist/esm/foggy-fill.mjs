export const name="foggy-fill";
export const id="dl_03b5649f2662e1655eba";
export const url=new URL("../icons/nature/weather/foggy/foggy-fill.svg?v=ada32c3e9c3593077428f3f210c302f2892cfbb041d53bb57a535eef8dd10359",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
