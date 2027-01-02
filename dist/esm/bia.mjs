export const name="bia";
export const id="dl_048dbb1d0f6e829d3302";
export const url=new URL("../icons/health-medical/fitness-wellness/bia/bia.svg?v=b2838f23399c773ae3dde664342e022cd9c40452a4c138e55175e5db1cee87cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
