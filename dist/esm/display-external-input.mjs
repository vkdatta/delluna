export const name="display-external-input";
export const id="dl_e9bbb36ae3e952765728";
export const url=new URL("../icons/ui/actions/display-external-input/display-external-input.svg?v=e6c4fcd68195c6de605760984e91702887c0b18a20d5fa01ecafd62b3dc863dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
