export const name="align-right-thin";
export const id="dl_57310beea56d4508a1e9";
export const url=new URL("../icons/ui/alignment-distribution/align-right/align-right-thin.svg?v=f0d92c3f4cb7606b01fbe2a4aef1aa3491962a4ef856194d0af29aed4a6beea7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
