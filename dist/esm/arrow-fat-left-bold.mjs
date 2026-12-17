export const name="arrow-fat-left-bold";
export const id="dl_e3143c3ef05c4e5c93c5";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-left/arrow-fat-left-bold.svg?v=56a6f02f377b6558bb424f71cf04033572f6f7b21c06e0f031208e2702aec80d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
