export const name="meteor-thin";
export const id="dl_a6c18ce80aa24823a414";
export const url=new URL("../icons/nature/space-landscape-fire/meteor/meteor-thin.svg?v=f7a70c1a1fd877c1bea98234fd295616d7b14b70766a4add4491ed959f3ec67b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
