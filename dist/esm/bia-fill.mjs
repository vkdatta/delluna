export const name="bia-fill";
export const id="dl_afe1f287e6ca9bdbc461";
export const url=new URL("../icons/health-medical/fitness-wellness/bia/bia-fill.svg?v=495c2f9885cc0bb8516085a468d96ff2622d6d0c782571a5e5c8825b2082e9b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
