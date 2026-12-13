export const name="closed-caption";
export const id="dl_8903e1963d664ab6afdc";
export const url=new URL("../icons/media/video-cinema/closed-caption/closed-caption.svg?v=6e628a504d52378254364a7d200f0f102daff88fdb0777e56831d809aa3a3a6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
