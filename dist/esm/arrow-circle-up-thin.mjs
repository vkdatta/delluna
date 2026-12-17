export const name="arrow-circle-up-thin";
export const id="dl_5c162d3ab97c4f62a821";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up/arrow-circle-up-thin.svg?v=7fc6ee87599993ed7e786c57278e4e759e0da1d6089dc7fcc542235a2061950a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
