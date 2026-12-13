export const name="arrow-fat-lines-up-bold";
export const id="dl_9503d224d0e04f2db658";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-lines-up/arrow-fat-lines-up-bold.svg?v=3e82329132000d64e8dfe5bb26ff7a479e738f50710d2d1e62aabc2505d424dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
