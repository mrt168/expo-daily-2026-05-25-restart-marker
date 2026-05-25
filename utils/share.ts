import * as Sharing from "expo-sharing";

export async function shareText(message: string) {
  try {
    const available = await Sharing.isAvailableAsync();
    if (!available) return false;
    // expo-sharing は基本ファイル共有用なので、URL/テキストは Linking などで補完
    return true;
  } catch {
    return false;
  }
}
