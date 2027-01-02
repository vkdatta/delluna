export const name="smiley-worried";
export const id="dl_5a55c3934c3c5408a6c0";
export const url=new URL("../icons/people/faces-emotions/smiley-worried/smiley-worried.svg?v=a10fe009b4cecfc4fe2d9f9bbd270a91125ec260e41ced9bb1f9c3ce65d52515",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
