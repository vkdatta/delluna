export const name="file-clock";
export const id="dl_065419471e444a068768";
export const url=new URL("../icons/files-storage/files/file-clock/file-clock.svg?v=4fdd152185cb4203551ffe750cf08508a8e3211a1b9e2f44084093423272cb57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
