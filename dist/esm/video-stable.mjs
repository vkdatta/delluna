export const name="video-stable";
export const id="dl_db3d040de729e58b8cd3";
export const url=new URL("../icons/media/video-cinema/video-stable/video-stable.svg?v=c1cafcb9e762eb12bb220f9e41374e9144ac0fd2760dc9da053b483dbae01979",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
