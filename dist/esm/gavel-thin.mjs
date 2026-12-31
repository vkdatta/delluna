export const name="gavel-thin";
export const id="dl_bbaf0f7f020a458db565";
export const url=new URL("../icons/education-work/legal-approval/gavel/gavel-thin.svg?v=f7369d4b4b6a156d10bd1673f1a9b7f1ad6538ce6dc416b3e1ff1edb57ff0ad7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
