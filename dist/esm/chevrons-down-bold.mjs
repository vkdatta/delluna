export const name="chevrons-down-bold";
export const id="dl_a57cd465d96c4d59a369";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down/chevrons-down-bold.svg?v=42afbf51bd63dde67783b7486c67879b126c06c9c81c98ab28a51eb506361404",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
