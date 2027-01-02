export const name="real-estate-agent";
export const id="dl_22cbf1a629200e1838ec";
export const url=new URL("../icons/maps-places/buildings/real-estate-agent/real-estate-agent.svg?v=7216d36b8768efdfdfd2832c032be0b5e6b7fa5ee95deab9b2e051541f1b0174",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
