export const name="zodiac-indian-dhanu-thin";
export const id="dl_044353c44c914ce281b7";
export const url=new URL("../icons/icons/zodiac-indian-dhanu/zodiac-indian-dhanu-thin.svg?v=31ad4d506c89884029d5a133502e417003e3ddeae88909012eae237a2f5feb34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
