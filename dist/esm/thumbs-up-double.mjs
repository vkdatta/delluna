export const name="thumbs-up-double";
export const id="dl_9ded4301bd517b86c726";
export const url=new URL("../icons/people/hands-gestures/thumbs-up-double/thumbs-up-double.svg?v=ef164463001126528582c60144a5dcc0964ecc8d5cf0be5537182ed3ea077f41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
