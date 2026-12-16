// Backend ko call karne ka ek hi function.
// Example: apiCall("/api/class", "POST", { name: "10A" })
export async function apiCall(url, method = "GET", body = null) {
  try {
    const options = {
      method: method,
      headers: { "Content-Type": "application/json" },
    };
    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const data = await response.json();
    return data; // { message, status, result }
  } catch (error) {
    return { message: "Server se connect nahi ho paya", status: 500 };
  }
}
