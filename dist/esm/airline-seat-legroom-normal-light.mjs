export const name="airline-seat-legroom-normal-light";
export const id="dl_f80b85400cf4443a9246";
export const url=new URL("../icons/icons/airline-seat-legroom-normal/airline-seat-legroom-normal-light.svg?v=a0e9cf33669b0a1465794dde66fbeb61987e546e073cc5b22e6774abb5f9b87f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
