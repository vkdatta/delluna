export const name="binoculars-thin";
export const id="dl_8cd5e769ac1f4fd68576";
export const url=new URL("../icons/media/photography-camera/binoculars/binoculars-thin.svg?v=ee615016139ec98e88dcb78561861ca32a2893c47ca3912394c846f7b08fa665",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
