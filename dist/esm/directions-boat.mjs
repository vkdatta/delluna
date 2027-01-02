export const name="directions-boat";
export const id="dl_5fc047857682d89a21ba";
export const url=new URL("../icons/transport/air-sea/directions-boat/directions-boat.svg?v=971df2e5fa1b97f9b07bb654c3d43c5281f301c1d01832d354af505d7a1593f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
