export const name="nest-cam-floodlight-fill";
export const id="dl_529f479310ad0a5c5130";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-floodlight/nest-cam-floodlight-fill.svg?v=fc0644d8525731b0bb1edefa5c8b2b2e1a778a61c15c953b3d2f41a4fcbd64fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
