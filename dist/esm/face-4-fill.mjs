export const name="face-4-fill";
export const id="dl_5b3f08d454efedccd3f0";
export const url=new URL("../icons/people/faces-emotions/face-4/face-4-fill.svg?v=faf177d526e0c46c2fc8fdd6cbcd81bce2c2b2c1b9db039c6daf021062697287",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
