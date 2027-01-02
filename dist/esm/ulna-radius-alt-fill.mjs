export const name="ulna-radius-alt-fill";
export const id="dl_3afafdc9cdd385e53243";
export const url=new URL("../icons/health-medical/anatomy-specialties/ulna-radius-alt/ulna-radius-alt-fill.svg?v=df93568ca79c18d7c8db978f716f54013e3275257e092c67bc62584829f4a85b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
