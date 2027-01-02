export const name="face";
export const id="dl_bd7e82f02cd417eb06e6";
export const url=new URL("../icons/people/faces-emotions/face/face.svg?v=8054fb19f5ca9936cdab59dee39d3184bf292c39cbd579f5dc0dff4a4c357c09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
