export const name="mouse-pointer-ban";
export const id="dl_10c6648671134cf0aab4";
export const url=new URL("../icons/devices/computers/mouse-pointer-ban/mouse-pointer-ban.svg?v=2082e759dd519b53c9724f5d8df83a7835407d43d85acac8f5a20e8c1aa2e800",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
