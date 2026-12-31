export const name="cube-focus";
export const id="dl_4dabd53fa39f48b4b105";
export const url=new URL("../icons/shapes/basic-shapes/cube-focus/cube-focus.svg?v=b7fa0ddf7a385c3ad752a31fac52fddf98884d777c820a66d9dcbb0a8680c480",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
