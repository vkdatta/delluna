export const name="nest-cam-wired-stand-fill";
export const id="dl_1e4e3bc9092b404abd9c";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-wired-stand/nest-cam-wired-stand-fill.svg?v=92e8dedd605d73145ee9102e266162bbde3b100c69b52f2f4d4449136376f49f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
