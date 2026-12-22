export const name="flag-pennant-light";
export const id="dl_c14b0f3bc6f14593a748";
export const url=new URL("../icons/symbols/flags-signs/flag-pennant/flag-pennant-light.svg?v=8674599b07b6fe708dd7b1accf90e1d448447672b251cb20f455b40676bb3c78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
