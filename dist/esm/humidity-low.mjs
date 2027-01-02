export const name="humidity-low";
export const id="dl_c0c19de64cea4c3905ee";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-low/humidity-low.svg?v=e7d4b46430ca7e48b752be8408894167e27dd50ea928b643258fea40385be65e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
