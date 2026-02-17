// import {prevUser} from "./context/UserContex"
// export async function query() {
// 	const response = await fetch(
// 		"https://cors-anywhere.herokuapp.com/https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0"
// 		,
// 		{
// 			headers: {
// 				Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
// 				"Content-Type": "application/json",
// 			},
// 			method: "POST",
// 			body: JSON.stringify({inputs:prevUser.prompt}),
// 		}
// 	);
// 	if (!response.ok) {
//     const error = await response.json();
//     throw new Error(error.error || "Failed to generate image");
//   }

//   return await response.blob();
// }



// query().then((response) => {
//     // Use image
// });

// // "https://router.huggingface.co/fal-ai/fal-ai/fast-sdxl?_subdomain=queue"

import { prevUser } from "./context/UserContex";

export async function query() {
  // Use the new Router URL as requested by the error message
  // We use the 'black-forest-labs/FLUX.1-schnell' or 'stabilityai/stable-diffusion-xl-base-1.0'
  const URL = "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0";

  const response = await fetch(URL, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify({ 
      inputs: prevUser.prompt || "A high quality digital art piece" 
    }),
  });

  if (!response.ok) {
    // If you get a 402 here, it means the 'Free' limit for this model is hit
    const errorData = await response.json();
    throw new Error(errorData.error || `Status: ${response.status}`);
  }

  return await response.blob();
}