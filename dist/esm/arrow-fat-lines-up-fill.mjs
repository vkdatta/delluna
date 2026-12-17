export const name="arrow-fat-lines-up-fill";
export const id="dl_b4c84b335e8f4b4fac95";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-lines-up/arrow-fat-lines-up-fill.svg?v=ab4f31bf5b5aa32ec78cb73151ec336e93461fbf50d5786f2b0d58dbe6f5217d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
