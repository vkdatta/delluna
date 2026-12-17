export const name="position_bottom_right";
export const id="dl_8c55ef4e5b860abdc208";
export const url=new URL("../icons/arrows/straight/position_bottom_right/position_bottom_right.svg?v=326d712f6b7a2e5a3e08c96577ee0b4ea26200516cac1f6aaa629f6e5c62b23a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
