export const name="airline-seat-legroom-normal-bold";
export const id="dl_7f391c5e2c8b4da19898";
export const url=new URL("../icons/icons/airline-seat-legroom-normal/airline-seat-legroom-normal-bold.svg?v=d9213219731894e4c6dd3e5bbc0b44b2eacfe517889810d1b67bc12bcd28d28c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
