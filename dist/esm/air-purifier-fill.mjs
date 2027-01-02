export const name="air-purifier-fill";
export const id="dl_920d7b4593741aa5db8a";
export const url=new URL("../icons/smart-home/climate-hvac/air-purifier/air-purifier-fill.svg?v=a28ea42c4c807f4e6492cc9132ceb42a4141485fd01f18252783ad50777ffe40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
