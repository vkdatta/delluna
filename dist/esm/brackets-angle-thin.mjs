export const name="brackets-angle-thin";
export const id="dl_4beacb3128d84f9082c6";
export const url=new URL("../icons/text-editing/formatting/brackets-angle/brackets-angle-thin.svg?v=af8f0631553d603f2519092d61ee535ff616e3d50e0c5c3bd47a3ab38f253625",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
