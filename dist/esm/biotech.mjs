export const name="biotech";
export const id="dl_859be6496ebdca359cab";
export const url=new URL("../icons/health-medical/science-lab/biotech/biotech.svg?v=165fee74301509dbf744ddf9566a29385a451982c574c5b69c6338be4caad424",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
