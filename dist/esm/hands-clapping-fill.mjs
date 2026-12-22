export const name="hands-clapping-fill";
export const id="dl_a4a8806f2c864f3a8d29";
export const url=new URL("../icons/people/hands-gestures/hands-clapping/hands-clapping-fill.svg?v=af5ab0b21053ddcf702dd0796f1a6d58e60f3083a68eb46e744e5de2ab345124",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
