export const name="dropdown-fill";
export const id="dl_702aeba530e411158b1d";
export const url=new URL("../icons/ui/selection-controls/dropdown/dropdown-fill.svg?v=d62326d2c979daddc14a745296de613184a5eac6c5766b2054777e304a399d7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
