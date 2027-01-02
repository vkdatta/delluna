export const name="nest-cam-iq-outdoor";
export const id="dl_784febdb79e545baf250";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-iq-outdoor/nest-cam-iq-outdoor.svg?v=543f1960ec2db4c11b7763cd2d3aca13aac10ff686fec61c1d539d798d326a5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
