export const name="nest-cam-wired-stand";
export const id="dl_0642efcf024448942665";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-wired-stand/nest-cam-wired-stand.svg?v=b87a6882eb48a482cc16eb7785d91d10b5fb89fb94a4dbb409717fcd92b8ce5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
