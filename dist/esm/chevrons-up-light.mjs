export const name="chevrons-up-light";
export const id="dl_3b75d336d3d4480b89e3";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up/chevrons-up-light.svg?v=1c7a7e3e97ef26878e51e6c027b051af181dad2a9f63fbea7b2b994f118a3dd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
