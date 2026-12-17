export const name="list-checks-thin";
export const id="dl_c2e256a6d6114adca949";
export const url=new URL("../icons/text-editing/lists/list-checks/list-checks-thin.svg?v=cc472e6a003f966731615392fc0a54d4a58f2c27c4f3a67b9f2cc41f2a90c35f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
