export const name="flower-lotus-bold";
export const id="dl_d6e0b1ab35c34e789825";
export const url=new URL("../icons/nature/plants-trees/flower-lotus/flower-lotus-bold.svg?v=0e80ea84becfdd63c48b0ec95f0e1029265943b498f9f3fb79aa13041e9dd859",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
