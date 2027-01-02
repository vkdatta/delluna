export const name="smiley-frustrated-fill";
export const id="dl_8621b6236329a6cf6edc";
export const url=new URL("../icons/people/faces-emotions/smiley-frustrated/smiley-frustrated-fill.svg?v=d9053a5a938011f07ccc6fb6ad7f2abe8f1eea1a2661c08349556f476eddc5d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
