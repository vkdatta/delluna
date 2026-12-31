export const name="activity-thin";
export const id="dl_46193315f17744a2acfa";
export const url=new URL("../icons/icons/activity/activity-thin.svg?v=665b18c77dda26c9091115278514d1044bb9c16e57fc0c85f35aeb625ec039ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
