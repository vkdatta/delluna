export const name="git-branch-bold";
export const id="dl_159a7240c8f1490a97d7";
export const url=new URL("../icons/development/version-control/git-branch/git-branch-bold.svg?v=218deaab215d7fd4f5d383de00e7137f266d95faf0adbe0490567a754928e165",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
