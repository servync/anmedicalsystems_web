const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

export type Web3FormsResult = { success: boolean; message?: string };

/** Posts form fields to Web3Forms as JSON. Throws on network failure; callers show a generic error. */
export async function submitToWeb3Forms(formData: FormData): Promise<Web3FormsResult> {
  if (!WEB3FORMS_ACCESS_KEY) {
    return { success: false, message: "Missing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in environment." };
  }
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(Object.fromEntries(formData.entries())),
  });
  const raw = await response.text();
  let data: Web3FormsResult;
  try {
    data = JSON.parse(raw) as Web3FormsResult;
  } catch {
    data = { success: false, message: "Unexpected response from Web3Forms." };
  }
  return { success: response.ok && Boolean(data.success), message: data.message };
}
