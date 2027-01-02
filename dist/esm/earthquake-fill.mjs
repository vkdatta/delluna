export const name="earthquake-fill";
export const id="dl_cb895086cc7c6bacd537";
export const url=new URL("../icons/nature/hazards-disasters/earthquake/earthquake-fill.svg?v=f42464399562d3ec170733e9034fe8cd22b997039e72c1d513f70e74c734bdf8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
