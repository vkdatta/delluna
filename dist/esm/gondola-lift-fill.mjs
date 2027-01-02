export const name="gondola-lift-fill";
export const id="dl_c812281ed867948e89e0";
export const url=new URL("../icons/transport/public-transit/gondola-lift/gondola-lift-fill.svg?v=5aac92fdea855352d90e1a1c7bfdd5fe0773c9dc2e9376e74df853ac935a123e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
