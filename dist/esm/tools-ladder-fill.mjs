export const name="tools-ladder-fill";
export const id="dl_f31e2550e24514afb6fe";
export const url=new URL("../icons/tools-energy/hand-tools/tools-ladder/tools-ladder-fill.svg?v=8e4e754a3da434b416b77206f918c794a2c758b20c3e92d44ca7e54835424a8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
