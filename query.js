import { url, cookie } from "./constants.js"

export default async (payload) => {
  try {
    const { data } = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie,
      },
      body: JSON.stringify(payload),
    }).then((response) => response.json())

    return data
  } catch (error) {
    console.error("Error:", error)
  }
}
