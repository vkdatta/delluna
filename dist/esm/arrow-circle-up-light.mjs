export const name="arrow-circle-up-light";
export const id="dl_1516a03c3259451f9b56";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up/arrow-circle-up-light.svg?v=2c73059d4aaf91f471023c511c09ddb177f810df8596b34048694fa07b72cdcc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
