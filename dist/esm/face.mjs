export const name="face";
export const id="dl_bd7e82f02cd417eb06e6";
export const url=new URL("../icons/people/faces-emotions/face/face.svg?v=310ffd43611cccde822707543915607492a5f83f6bfb66599b0ca4759b537868",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
