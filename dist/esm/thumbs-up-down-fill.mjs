export const name="thumbs-up-down-fill";
export const id="dl_c364d832fe5ed085dd0f";
export const url=new URL("../icons/people/hands-gestures/thumbs-up-down/thumbs-up-down-fill.svg?v=8bcd6bef84b996b5f37b6c6b58d667ef7ad93b3d3f9cf9a13775a2add98908d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
