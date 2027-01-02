export const name="tv-remote";
export const id="dl_92c0e4139d6c2596ecf7";
export const url=new URL("../icons/media/video-cinema/tv-remote/tv-remote.svg?v=7d87b093da5263a46f31c83dfd5cd75e6317dc2aa14abaca698d6d164bcf1cb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
