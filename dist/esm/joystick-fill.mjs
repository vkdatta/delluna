export const name="joystick-fill";
export const id="dl_3c5534c06eeb82839f08";
export const url=new URL("../icons/leisure/games-toys/joystick/joystick-fill.svg?v=1e8a56ba5eb2f6050046db127ec4f2ea26568378122edde78c2e7241d65c920b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
