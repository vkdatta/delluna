export const name="home-max-dots";
export const id="dl_1bcd67af58c2e7d348dd";
export const url=new URL("../icons/smart-home/nest-devices/home-max-dots/home-max-dots.svg?v=f699ecffe224b792491d3501e63b27653280ca9ae504b3afbe272ded4482f3e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
