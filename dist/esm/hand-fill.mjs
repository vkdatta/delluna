export const name="hand-fill";
export const id="dl_1e3036b877974103b5de";
export const url=new URL("../icons/people/hands-gestures/hand/hand-fill.svg?v=9a1598a0dce127935ad97ede769c77629f422de7a1eabe54b4ec1b2d0c19369b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
