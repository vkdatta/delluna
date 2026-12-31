export const name="mirror-rectangular";
export const id="dl_bd3f17c7e9de4df5a642";
export const url=new URL("../icons/drawing-design/color-effects/mirror-rectangular/mirror-rectangular.svg?v=762c2a3e9ff2bee53a6c3f140e88a951ebcdf56f9443fd98b4f281ad398dfb66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
