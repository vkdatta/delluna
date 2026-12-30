export const name="chevron-left-light";
export const id="dl_9df993c0cb5c435982de";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-left/chevron-left-light.svg?v=ab14523b0ad03accf869006aaf9f7bc91b152860f503ddfe7d9893d8a8e4e77d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
