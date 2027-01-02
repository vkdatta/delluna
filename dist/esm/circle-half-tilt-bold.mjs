export const name="circle-half-tilt-bold";
export const id="dl_2b22a44f74f74f48a606";
export const url=new URL("../icons/shapes/basic-shapes/circle-half-tilt/circle-half-tilt-bold.svg?v=014c29be2f1fd3b3fd2ead7c2be1d59b69dcf89f7d1a0bd39b39981f74c53e5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
