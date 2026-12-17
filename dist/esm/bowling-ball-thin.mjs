export const name="bowling-ball-thin";
export const id="dl_841b60a78e904b778280";
export const url=new URL("../icons/leisure/sports/bowling-ball/bowling-ball-thin.svg?v=1e131355ac5b89f28461945868f4efff599a869ced6f7d59c8088bc78add859c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
