export const name="dark-mode";
export const id="dl_a088bc2359816a25bace";
export const url=new URL("../icons/ui/display-theme/dark-mode/dark-mode.svg?v=a610067cab665ba1970b7269abf99d4191aa78d73fe02ddf897a66d67d93c902",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
