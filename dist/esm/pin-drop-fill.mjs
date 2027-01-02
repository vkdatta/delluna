export const name="pin-drop-fill";
export const id="dl_98cab16ce4e641ae80a9";
export const url=new URL("../icons/maps-places/locations-pins/pin-drop/pin-drop-fill.svg?v=953d508deff5a72da8877cab97c9ba6fd66e3b9932c191e2f9b13d62a327603b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
