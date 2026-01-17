export const SetToken = async () => {
  if (typeof window !== 'undefined') {
    if (localStorage.getItem("MOVIES_TOKEN")) return;
  }
  
  const response = await fetch(`${process.env.NEXT_PUBLIC_TOKEN_URL}`);
  const {token} = await response.json();
  if (typeof window !== 'undefined') {
    localStorage.setItem("MOVIES_TOKEN", token);
  }
}