export const name="more-vert-fill";
export const id="dl_af2d1b643d4d2e6ffb04";
export const url=new URL("../icons/ui/menus-navigation/more-vert/more-vert-fill.svg?v=b530889389c086d76c9f64eb9ccadaf2563e88b2a997619bde3587168e4eca15",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
