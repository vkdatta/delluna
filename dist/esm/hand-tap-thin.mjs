export const name="hand-tap-thin";
export const id="dl_a92616a8ac7e4bfc93a8";
export const url=new URL("../icons/people/hands-gestures/hand-tap/hand-tap-thin.svg?v=9ee7d2677c57fa8294a99e583dc0085f5bde03ef9fb79709abfe0a64c8d846d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
