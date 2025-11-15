export async function getNFT (address) {
  const response = await fetch(`${process.env.REACT_APP_PUBLIC_URL}/user/user-nft?account=${address}`);
  return await response.json();
}