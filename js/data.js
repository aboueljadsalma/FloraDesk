export async function recupererPlantes() {
  try {
    const response = await fetch("data/plants.json");

    if (!response.ok) {
      throw new Error(`http error : ${response.status}`);
    }

    const donnees = await response.json();
    return donnees.plants;
  } catch (error) {
    console.error("failed to fetch JSON:", error);
    return [];
  }
}