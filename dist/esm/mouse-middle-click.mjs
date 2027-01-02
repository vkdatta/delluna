export const name="mouse-middle-click";
export const id="dl_68d26f864f1a4f6ab54a";
export const url=new URL("../icons/devices/computers/mouse-middle-click/mouse-middle-click.svg?v=1388548efe3db0f436a10755f3216a20105dad5927c5d27765faf34de9ac8ef0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
