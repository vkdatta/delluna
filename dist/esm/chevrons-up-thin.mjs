export const name="chevrons-up-thin";
export const id="dl_71b6e3389bdd4c04a057";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up/chevrons-up-thin.svg?v=08dc01780575a10c1a5c5bb0da2483b8b6129e1496ce4fd51c108e5bf82f8bb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
