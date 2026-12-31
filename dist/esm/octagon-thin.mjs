export const name="octagon-thin";
export const id="dl_d53f8c51a9c04028af7d";
export const url=new URL("../icons/shapes/basic-shapes/octagon/octagon-thin.svg?v=d5af77e977a1cc9f3b081f88e8c0018cb02388738dce61363f59a1357a9dda5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
