export const name="sign-out";
export const id="dl_f2b1ac5bbcbe3eeaae4f";
export const url=new URL("../icons/ui/actions/sign-out/sign-out.svg?v=511fe7958ef31f8904185631fd7045c11f35c8034a2a64ccb3bdcc4dfa81df77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
