export const name="back-hand";
export const id="dl_4805fca7456dc0f91199";
export const url=new URL("../icons/people/hands-gestures/back-hand/back-hand.svg?v=84d537aa5f6f953c9427ecf6c161138aa7bc3d5a0d5c81047cea0bda6dd1580a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
