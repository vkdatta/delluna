export const name="disabled-by-default";
export const id="dl_791146dd5ccdd073d0bc";
export const url=new URL("../icons/ui/selection-controls/disabled-by-default/disabled-by-default.svg?v=819004d2d8da4c58fe3e84cf116700cc1409bdde91e8e17b3d6ab0db34801b8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
