export const name="hand-heart";
export const id="dl_311e22ce355848f48e98";
export const url=new URL("../icons/people/hands-gestures/hand-heart/hand-heart.svg?v=4acb1cba8b484e0e0c60191a00a3bb45680102e83ae98eecdb1d554ad5e3557e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
