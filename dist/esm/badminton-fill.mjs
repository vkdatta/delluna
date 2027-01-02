export const name="badminton-fill";
export const id="dl_84ffd01c24ca02aa0fc4";
export const url=new URL("../icons/leisure/sports/badminton/badminton-fill.svg?v=c922c56b326a854bb1d6563ac6308b5dc1f86c139e9d820c6ac16b41662331f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
