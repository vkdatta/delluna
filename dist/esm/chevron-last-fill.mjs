export const name="chevron-last-fill";
export const id="dl_2e4f6b0e5e834f9b9b4c";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-last/chevron-last-fill.svg?v=89ce6c6ae27a5217a01dbf5a06c4dd18a0fca3f72afbfa203068f9b7a1edc205",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
