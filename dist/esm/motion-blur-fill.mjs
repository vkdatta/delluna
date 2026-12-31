export const name="motion-blur-fill";
export const id="dl_5ab9bf7558d5112f3871";
export const url=new URL("../icons/media/image-editing/motion-blur/motion-blur-fill.svg?v=08960edc5147c063a8901c18d7ae1874375ce6848bc0581984e07578c543ae43",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
