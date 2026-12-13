export const name="projector-screen-bold";
export const id="dl_5d33df8876744ae6a813";
export const url=new URL("../icons/media/video-cinema/projector-screen/projector-screen-bold.svg?v=866b18a15bea1c31bc6873402038a019b357c8e3bfac7580db896c3abc291527",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
