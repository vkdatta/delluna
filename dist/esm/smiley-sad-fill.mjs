export const name="smiley-sad-fill";
export const id="dl_157990a3d4af1f8ad40a";
export const url=new URL("../icons/people/faces-emotions/smiley-sad/smiley-sad-fill.svg?v=b7fa4a3bfedc94e03be417f6778bdc60776590496b7fd311abed0351f89b9bf6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
