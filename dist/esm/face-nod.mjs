export const name="face-nod";
export const id="dl_6c32cac3fd86079d055e";
export const url=new URL("../icons/people/faces-emotions/face-nod/face-nod.svg?v=4db10d835a6930b81fb25a39219dadf675b12b3aa79401d41f9798860b04a7f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
