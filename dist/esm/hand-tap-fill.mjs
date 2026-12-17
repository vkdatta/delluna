export const name="hand-tap-fill";
export const id="dl_e2e35716444f48bf895f";
export const url=new URL("../icons/people/hands-gestures/hand-tap/hand-tap-fill.svg?v=6a10822e2a9b5e5fd414474627471767311e5d4beac71b7a8a680914f41ea4c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
