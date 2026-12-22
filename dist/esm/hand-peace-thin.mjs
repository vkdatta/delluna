export const name="hand-peace-thin";
export const id="dl_2f7ad8b396734994a98f";
export const url=new URL("../icons/people/hands-gestures/hand-peace/hand-peace-thin.svg?v=b03fad4bd4226ec485fbde392c497e897722f565a9b3b7f124b96c5bb9bdef15",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
