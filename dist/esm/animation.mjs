export const name="animation";
export const id="dl_60121436287fff7d58d9";
export const url=new URL("../icons/media/video-cinema/animation/animation.svg?v=d56a2bcf1d30c6b1104175ba9585d1c5cfaa7317256f8873ac55511e012ef880",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
