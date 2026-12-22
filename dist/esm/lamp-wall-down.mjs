export const name="lamp-wall-down";
export const id="dl_fe975e6379134dbcb1b8";
export const url=new URL("../icons/smart-home/lighting/lamp-wall-down/lamp-wall-down.svg?v=9082078d2e3148450447d1c907a97ef799b18815ab77c93a71067f6829072355",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
