export const name="crop-16-9-fill";
export const id="dl_927bfe60aadae8ca0316";
export const url=new URL("../icons/media/image-editing/crop-16-9/crop-16-9-fill.svg?v=596f748aa5b4dbec4a98f98abfc5d9fa654d661c4e93b9c9810770768756f499",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
