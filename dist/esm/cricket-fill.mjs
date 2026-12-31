export const name="cricket-fill";
export const id="dl_026edaf413a544d5a7fe";
export const url=new URL("../icons/leisure/sports/cricket/cricket-fill.svg?v=4f56aa07c886e4e09695cf9d2880a277776a8c38162a80f9f4deb57c55f803a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
