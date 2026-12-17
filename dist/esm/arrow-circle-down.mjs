export const name="arrow-circle-down";
export const id="dl_344776373dbe4fff87fa";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-down/arrow-circle-down.svg?v=023031c9c7858af9f614b5bc5e8f5f511d59dc4990cfab5ef5c6cd65d1b90f3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
