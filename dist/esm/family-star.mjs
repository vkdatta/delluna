export const name="family-star";
export const id="dl_98fa5ef7160a98fb017f";
export const url=new URL("../icons/people/groups-community/family-star/family-star.svg?v=79ae8c4d9c194fe77067864977350ba13ea7333e8b387b8661b140e5214d3fb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
