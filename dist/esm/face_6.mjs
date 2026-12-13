export const name="face_6";
export const id="dl_17b3372a521d02f81149";
export const url=new URL("../icons/people/faces-emotions/face_6/face_6.svg?v=38317722145fe948ae49d4828a5ddfd0d01027df9c2acf03c3491ab475c8d6e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
