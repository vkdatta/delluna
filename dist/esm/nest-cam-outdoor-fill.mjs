export const name="nest-cam-outdoor-fill";
export const id="dl_0c9ec500bab583cba0ac";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-outdoor/nest-cam-outdoor-fill.svg?v=18362679026a1b5afdb465d81028f60ee378678ebeb066d905b0d9e9c10c69ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
