export const name="hand-withdraw-thin";
export const id="dl_70def84dea0f451eb4f7";
export const url=new URL("../icons/people/hands-gestures/hand-withdraw/hand-withdraw-thin.svg?v=f36b4145f244849b4ecf0e083dc025e9f97644e3f23028c330909d54a9fb0e4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
