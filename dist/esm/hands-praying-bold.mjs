export const name="hands-praying-bold";
export const id="dl_399890946537422aaa68";
export const url=new URL("../icons/people/hands-gestures/hands-praying/hands-praying-bold.svg?v=ded7b3f2412380a9b4cfcf55143231a5a4ed92d5147a678aab99855f7afcea61",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
