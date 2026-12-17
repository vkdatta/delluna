export const name="back_hand";
export const id="dl_4805fca7456dc0f91199";
export const url=new URL("../icons/people/hands-gestures/back_hand/back_hand.svg?v=e5be1049e6a7f76e1dae2852e7367438ba02a5895d5b8c3c4df3c810d55038f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
