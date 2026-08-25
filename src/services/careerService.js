const API_URL = "https://script.google.com/macros/s/AKfycbwp3lchpiJBZlrJDoMGLwjT_AHFL0t1SbuXJep8oN_ixMrlwRYEnNod9_phmPXcLQGboQ/exec";

export async function getOpportunities() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch opportunities");
  }

  const data = await response.json();

  return data;
}