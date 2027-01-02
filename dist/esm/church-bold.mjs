export const name="church-bold";
export const id="dl_4e4a9a5f35834b079086";
export const url=new URL("../icons/maps-places/buildings/church/church-bold.svg?v=6af510f42189d3edfcde862700791c0f8203d1325e3fa2fbfe88a075db616412",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
