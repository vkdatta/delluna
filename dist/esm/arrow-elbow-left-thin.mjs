export const name="arrow-elbow-left-thin";
export const id="dl_f1ec34a800b3467eb001";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left/arrow-elbow-left-thin.svg?v=87d33dedb083c3249e2284f33ee00eff458887b8644b11302f74b87fe78b684d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
