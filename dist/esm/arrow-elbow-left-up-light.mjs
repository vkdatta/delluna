export const name="arrow-elbow-left-up-light";
export const id="dl_47ac53e34df0497eb3fe";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-up/arrow-elbow-left-up-light.svg?v=aad51af03eec5ae925c120f13c228cfc95dae99147f7505e15a32f18e22ebd78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
