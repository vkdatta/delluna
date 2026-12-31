export const name="chevrons-down-fill";
export const id="dl_6819106e878d4ad6913d";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down/chevrons-down-fill.svg?v=f994ff436796ff3ffdd76c84e41b5cc1731c776be1b6169e90ac1329601267f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
