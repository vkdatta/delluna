export const name="arrow-circle-up-left-fill";
export const id="dl_d80d3141f87e4565be43";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up-left/arrow-circle-up-left-fill.svg?v=524354514bec4829e20419b5f366d5b0088c21826935584dfe5d6362c9e8ff8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
