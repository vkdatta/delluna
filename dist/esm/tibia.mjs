export const name="tibia";
export const id="dl_867f6604f725e1434371";
export const url=new URL("../icons/health-medical/anatomy-specialties/tibia/tibia.svg?v=2f1688f00befa1c9d80b5495b3c4ab41e7d0241f7a88d5c9c2b59582477bd242",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
